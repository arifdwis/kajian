<?php

namespace App\Services;

use App\Jobs\SendWhatsAppNotification;
use App\Models\Notifikasi;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Log;

class NotificationService
{
    /**
     * Send in-app notification and queue anti-spam WhatsApp notification (GOWA) if enabled.
     */
    public function send(int $userId, string $title, string $message, ?int $kajianId = null, string $type = 'status'): Notifikasi
    {
        $notif = Notifikasi::create([
            'id_user' => $userId,
            'from_user_id' => auth()->id(),
            'id_kajian' => $kajianId,
            'title' => $title,
            'message' => $message,
            'type' => $type,
            'is_read' => false,
        ]);

        $user = User::find($userId);
        if ($user && !empty($user->phone)) {
            $waMessage = $this->formatWhatsAppMessage($user->name, $title, $message);
            $this->queueWhatsApp($user->phone, $waMessage, $title);
        }

        return $notif;
    }

    /**
     * Normalize Indonesian phone number to GOWA JID format (e.g. 628123456789@s.whatsapp.net).
     */
    public function normalizePhone(string $phone): ?string
    {
        $digits = preg_replace('/[^0-9]/', '', $phone);
        if ($digits === '' || strlen($digits) < 9) {
            return null;
        }

        if (str_starts_with($digits, '0')) {
            $digits = '62' . substr($digits, 1);
        } elseif (str_starts_with($digits, '8')) {
            $digits = '62' . $digits;
        }

        if (!str_starts_with($digits, '62') || strlen($digits) < 10) {
            return null;
        }

        return $digits . '@s.whatsapp.net';
    }

    /**
     * Format a natural, polite, non-spammy formal WhatsApp message.
     */
    public function formatWhatsAppMessage(?string $recipientName, string $title, string $message): string
    {
        $name = trim((string) $recipientName);
        $greeting = ($name !== '' && !preg_match('/^\d{8,}$/', $name))
            ? "Yth. {$name},"
            : 'Yth. Bapak/Ibu,';

        $tz = config('services.whatsapp.timezone', 'Asia/Makassar');
        $timestamp = now($tz)->format('d/m/Y H:i') . ' WITA';

        return "{$greeting}\n\n"
            . "*{$title}*\n"
            . "{$message}\n\n"
            . "Silakan cek detailnya di aplikasi SIKAJIAN Bapperida Kota Samarinda.\n"
            . "_Pesan otomatis sistem • {$timestamp}_";
    }

    /**
     * Apply anti-spam checks (dedup, per-recipient rate limit, global daily cap, quiet hours, jittered stagger)
     * and dispatch to queue.
     */
    protected function queueWhatsApp(string $rawPhone, string $waMessage, string $dedupTitle): void
    {
        $cfg = config('services.whatsapp');

        if (!($cfg['enabled'] ?? false)) {
            Log::info("WA GOWA disabled. Would notify {$rawPhone}: {$dedupTitle}");
            return;
        }

        if (empty(trim((string) ($cfg['url'] ?? '')))) {
            Log::info("WA GOWA URL missing. Would notify {$rawPhone}: {$dedupTitle}");
            return;
        }

        $phoneJid = $this->normalizePhone($rawPhone);
        if (!$phoneJid) {
            Log::info("WA GOWA invalid phone skipped: {$rawPhone}");
            return;
        }

        $tz = $cfg['timezone'] ?? 'Asia/Makassar';

        // 1. Deduplication: skip identical title+recipient within cooldown window
        $dedupMinutes = (int) ($cfg['dedup_minutes'] ?? 30);
        $dedupKey = 'wa_dedup_' . md5($phoneJid . '|' . $dedupTitle . '|' . mb_substr($waMessage, 0, 120));
        if ($dedupMinutes > 0 && Cache::has($dedupKey)) {
            Log::info("WA GOWA duplicate skipped ({$dedupMinutes}m cooldown) for {$phoneJid}: {$dedupTitle}");
            return;
        }

        // 2. Per-recipient minimum interval (seconds)
        $minInterval = (int) ($cfg['min_interval_per_recipient'] ?? 60);
        $lastSentKey = 'wa_last_sent_' . md5($phoneJid);
        if ($minInterval > 0 && Cache::has($lastSentKey)) {
            Log::info("WA GOWA recipient cooldown ({$minInterval}s) skipped for {$phoneJid}");
            return;
        }

        // 3. Per-recipient hourly cap
        $hourKey = 'wa_hour_count_' . md5($phoneJid) . '_' . now($tz)->format('Y-m-d-H');
        $maxPerHour = (int) ($cfg['max_per_recipient_per_hour'] ?? 10);
        $currentHourCount = (int) Cache::get($hourKey, 0);
        if ($maxPerHour > 0 && $currentHourCount >= $maxPerHour) {
            Log::warning("WA GOWA hourly cap ({$maxPerHour}) reached for {$phoneJid}");
            return;
        }

        // 4. Global daily cap check
        $todayKey = 'wa_global_count_' . now($tz)->format('Y-m-d');
        $globalMax = (int) ($cfg['global_max_per_day'] ?? 80);
        if ($globalMax > 0 && (int) Cache::get($todayKey, 0) >= $globalMax) {
            Log::warning("WA GOWA global daily cap ({$globalMax}) reached.");
            return;
        }

        // Mark anti-spam cache keys
        if ($dedupMinutes > 0) {
            Cache::put($dedupKey, true, now()->addMinutes($dedupMinutes));
        }
        if ($minInterval > 0) {
            Cache::put($lastSentKey, true, now()->addSeconds($minInterval));
        }
        Cache::put($hourKey, $currentHourCount + 1, now($tz)->endOfHour());

        // 5. Calculate staggered human-like send time (with quiet hours protection)
        $sendAt = $this->calculateNextSendTime($cfg, $tz);

        // Deterministic idempotency key for GOWA (max 255 printable ASCII chars)
        $idempotencyKey = 'sikajian-' . substr(hash('sha256', $phoneJid . '|' . $dedupTitle . '|' . now($tz)->format('Y-m-d-H')), 0, 32);

        SendWhatsAppNotification::dispatch($phoneJid, $waMessage, $idempotencyKey)
            ->delay($sendAt);

        Log::info("WA GOWA queued for {$phoneJid} at " . $sendAt->toIso8601String());
    }

    /**
     * Stagger outgoing WhatsApp messages with random jitter and respect quiet hours.
     */
    protected function calculateNextSendTime(array $cfg, string $tz): Carbon
    {
        $now = now($tz);
        $delayMin = max(5, (int) ($cfg['delay_min'] ?? 15));
        $delayMax = max($delayMin, (int) ($cfg['delay_max'] ?? 35));
        $jitter = random_int($delayMin, $delayMax);

        $quietStart = $cfg['quiet_start'] ?? null;
        $quietEnd = $cfg['quiet_end'] ?? null;

        $baseTime = $now->copy();
        if ($quietStart !== null && $quietEnd !== null && $quietStart !== '' && $quietEnd !== '') {
            $qs = (int) $quietStart;
            $qe = (int) $quietEnd;
            $hour = $now->hour;

            if ($qs > $qe && ($hour >= $qs || $hour < $qe)) {
                $baseTime = $now->copy()->setTime($qe, 0, 0);
                if ($hour >= $qs) {
                    $baseTime->addDay();
                }
            } elseif ($qs < $qe && $hour >= $qs && $hour < $qe) {
                $baseTime = $now->copy()->setTime($qe, 0, 0);
            }
        }

        $slotKey = 'wa_next_send_slot';
        $lastSlotTs = (int) Cache::get($slotKey, 0);
        $baseTs = $baseTime->timestamp;

        $scheduledTs = max($baseTs, $lastSlotTs) + $jitter;
        Cache::put($slotKey, $scheduledTs, now()->addHours(24));

        return Carbon::createFromTimestamp($scheduledTs, $tz);
    }
}
