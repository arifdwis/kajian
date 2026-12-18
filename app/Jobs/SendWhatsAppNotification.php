<?php

namespace App\Jobs;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Bus\Dispatchable;
use Illuminate\Queue\InteractsWithQueue;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class SendWhatsAppNotification implements ShouldQueue
{
    use Dispatchable, InteractsWithQueue, Queueable, SerializesModels;

    public int $tries = 2;
    public int $backoff = 60;

    public function __construct(
        public string $phoneJid,
        public string $message,
        public string $idempotencyKey
    ) {}

    public function handle(): void
    {
        $cfg = config('services.whatsapp');

        if (!($cfg['enabled'] ?? false)) {
            Log::info("WA GOWA disabled, skipping send to {$this->phoneJid}");
            return;
        }

        $baseUrl = rtrim((string) ($cfg['url'] ?? ''), '/');
        if ($baseUrl === '') {
            Log::warning("WA GOWA URL empty, skipping send to {$this->phoneJid}");
            return;
        }

        $endpoint = str_ends_with($baseUrl, '/send/message')
            ? $baseUrl
            : $baseUrl . '/send/message';

        // Re-check global daily cap right before hitting API
        $tz = $cfg['timezone'] ?? 'Asia/Makassar';
        $todayKey = 'wa_global_count_' . now($tz)->format('Y-m-d');
        $globalMax = (int) ($cfg['global_max_per_day'] ?? 80);
        $currentGlobal = (int) Cache::get($todayKey, 0);

        if ($globalMax > 0 && $currentGlobal >= $globalMax) {
            Log::warning("WA GOWA daily cap ({$globalMax}) reached, skipping {$this->phoneJid}");
            return;
        }

        $headers = [
            'Accept' => 'application/json',
            'Idempotency-Key' => $this->idempotencyKey,
        ];

        $deviceId = trim((string) ($cfg['device_id'] ?? ''));
        if ($deviceId !== '') {
            $headers['X-Device-Id'] = $deviceId;
        }

        $request = Http::timeout(10)->withHeaders($headers);

        $user = (string) ($cfg['user'] ?? '');
        $pass = (string) ($cfg['pass'] ?? '');
        if ($user !== '' || $pass !== '') {
            $request = $request->withBasicAuth($user, $pass);
        }

        try {
            $response = $request->post($endpoint, [
                'phone' => $this->phoneJid,
                'message' => $this->message,
            ]);

            if ($response->successful()) {
                Cache::put($todayKey, $currentGlobal + 1, now($tz)->endOfDay());
                Log::info("WA GOWA sent successfully to {$this->phoneJid}");
                return;
            }

            if ($response->status() === 409) {
                Log::warning("WA GOWA device not ready (409) for {$this->phoneJid}: " . $response->body());
                return;
            }

            if ($response->status() === 401) {
                Log::error("WA GOWA authentication failed (401). Check WA_GATEWAY_USER / WA_GATEWAY_PASS.");
                return;
            }

            Log::warning("WA GOWA failed ({$response->status()}) for {$this->phoneJid}: " . $response->body());
        } catch (\Throwable $e) {
            Log::error("WA GOWA exception for {$this->phoneJid}: " . $e->getMessage());
            throw $e;
        }
    }
}
