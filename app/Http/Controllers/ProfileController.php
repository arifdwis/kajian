<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use App\Models\Opd;
use App\Services\KajianService;

class ProfileController extends Controller
{
    public function edit(Request $request)
    {
        $user = $request->user();

        return Inertia::render('Backend/Profile/Edit', [
            'user' => $user,
            'bidangs' => Opd::orderBy('nama')->get(),
            'isProfileComplete' => $user->isProfileComplete(),
            'missingFields' => $user->missingProfileFields(),
        ]);
    }

    public function update(Request $request)
    {
        $user = $request->user();
        $wasIncomplete = !$user->isProfileComplete();

        $data = $request->validate([
            'name' => ['required', 'string', 'min:3', 'max:255', 'not_regex:/^\d{8,}$/'],
            'email' => ['required', 'string', 'email', 'max:255', 'unique:users,email,' . $user->id],
            'phone' => ['required', 'string', 'min:8', 'max:20'],
            'address' => ['required', 'string', 'min:5', 'max:255'],
            'id_opd' => ['nullable', 'integer', 'required_without:institution_name'],
            'institution_name' => ['nullable', 'string', 'max:255', 'required_without:id_opd'],
            'photo' => ['nullable', 'image', 'mimes:jpeg,png,jpg,webp', 'max:2048'],
        ], [
            'name.not_regex' => 'Nama lengkap tidak boleh hanya berisi NIP / angka.',
            'email.email' => 'Format alamat email tidak valid.',
            'phone.required' => 'No. Handphone / WA wajib diisi.',
            'address.required' => 'Alamat tinggal wajib diisi.',
            'id_opd.required_without' => 'Pilih OPD / Instansi atau tulis manual.',
            'institution_name.required_without' => 'Pilih OPD / Instansi atau tulis manual.',
            'photo.image' => 'File foto profil harus berupa gambar (JPG, PNG, WEBP).',
            'photo.max' => 'Ukuran foto profil maksimal 2 MB.',
        ]);

        if ($request->hasFile('photo')) {
            if ($user->photo && Storage::disk('public')->exists($user->photo)) {
                Storage::disk('public')->delete($user->photo);
            }
            $data['photo'] = $request->file('photo')->store('avatars', 'public');
        } else {
            unset($data['photo']);
        }

        if (!empty($data['id_opd'])) {
            $data['institution_name'] = null;
        } else {
            $data['id_opd'] = null;
        }

        $user->update($data);

        // Notify admins once a newly onboarded user completes their profile
        if ($wasIncomplete) {
            app(KajianService::class)->notifyAdmins(
                'Pengguna Baru Melengkapi Profil',
                "Akun \"{$user->name}\" ({$user->email}) telah melengkapi profil" . (empty($user->id_opd) ? ' dan belum ditetapkan OPD/bidangnya.' : '.'),
                'user_profile_completed'
            );
        }

        return redirect()->route('profile.edit')->with('success', 'Profil berhasil diperbarui dan sudah lengkap.');
    }
}
