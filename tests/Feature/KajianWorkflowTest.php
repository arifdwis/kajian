<?php

namespace Tests\Feature;

use App\Http\Middleware\EnsureProfileComplete;
use App\Models\Kajian;
use App\Models\KajianFile;
use App\Models\Keyword;
use App\Models\User;
use App\Services\KajianService;
use Illuminate\Http\Request;
use Illuminate\Support\Collection;
use Tests\TestCase;

class KajianWorkflowTest extends TestCase
{
    public function test_tim_attribute_decodes_double_encoded_json(): void
    {
        $kajian = new Kajian();
        $doubleEncoded = json_encode(json_encode(['Budi', 'Siti']));
        $kajian->setRawAttributes(['tim' => $doubleEncoded]);

        $this->assertSame(['Budi', 'Siti'], $kajian->tim);
    }

    public function test_validate_for_publish_requires_all_stages_and_pdf(): void
    {
        $service = app(KajianService::class);
        $kajian = new Kajian([
            'judul' => 'Kajian Uji',
        ]);
        $kajian->setRelation('keywords', new Collection());
        $kajian->setRelation('files', new Collection());

        $missing = $service->validateForPublish($kajian);

        $this->assertNotEmpty($missing);
        $this->assertTrue(
            collect($missing)->contains(fn ($m) => str_contains(strtolower($m), 'pdf')),
            'Seharusnya melaporkan berkas PDF wajib ada.'
        );
    }

    public function test_validate_for_publish_passes_when_complete(): void
    {
        $service = app(KajianService::class);
        $kajian = new Kajian([
            'judul' => 'Kajian Lengkap Kota Samarinda',
            'tahun_id' => 1,
            'bidang_id' => 1,
            'jenis_id' => 1,
            'ringkasan' => 'Ringkasan eksekutif kajian lengkap.',
            'latar_belakang' => 'Latar belakang kajian.',
            'tujuan' => 'Tujuan kajian.',
            'metodologi' => 'Metode kualitatif dan kuantitatif.',
            'lokasi' => 'Kota Samarinda',
            'penanggung_jawab' => 'Kepala Bapperida',
            'koordinator' => 'Koordinator Riset',
            'tanggal_mulai' => '2026-01-01',
            'tanggal_selesai' => '2026-06-30',
            'temuan' => 'Temuan utama penelitian.',
            'rekomendasi' => 'Rekomendasi kebijakan daerah.',
            'implikasi' => 'Implikasi terhadap RPJMD.',
        ]);

        $kw = new Keyword(['nama' => 'Samarinda']);
        $pdf = new KajianFile(['tipe' => 'pdf', 'file_path' => 'kajian/test.pdf', 'is_public' => true]);

        $kajian->setRelation('keywords', new Collection([$kw]));
        $kajian->setRelation('files', new Collection([$pdf]));

        $missing = $service->validateForPublish($kajian);

        $this->assertSame([], $missing);
    }

    public function test_ensure_profile_complete_redirects_incomplete_user(): void
    {
        $user = new User([
            'name' => '199703262025211007',
            'email' => '199703262025211007',
            'phone' => null,
            'address' => null,
            'id_opd' => null,
        ]);

        $request = Request::create('/dashboard', 'GET');
        $request->setUserResolver(fn () => $user);

        $middleware = new EnsureProfileComplete();
        $response = $middleware->handle($request, fn () => response('OK'));

        $this->assertSame(302, $response->getStatusCode());
        $this->assertStringContainsString('/profile', $response->headers->get('Location'));
    }

    public function test_ensure_profile_complete_allows_complete_user(): void
    {
        $user = new User([
            'name' => 'Budi Santoso',
            'email' => 'budi@samarindakota.go.id',
            'phone' => '081234567890',
            'address' => 'Jl. Kesuma Bangsa No. 1, Samarinda',
            'id_opd' => 1,
        ]);

        $request = Request::create('/dashboard', 'GET');
        $request->setUserResolver(fn () => $user);

        $middleware = new EnsureProfileComplete();
        $response = $middleware->handle($request, fn () => response('OK'));

        $this->assertSame(200, $response->getStatusCode());
        $this->assertSame('OK', $response->getContent());
    }
}
