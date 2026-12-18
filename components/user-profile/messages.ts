// Teks halaman profil & ganti kata sandi bersama (HRMS, CRM, CCR). Isi sama dengan profil MID
// (modules/mid/lib/i18n/messages.ts); bahasa diambil dari modul yang membuka halaman.
export type ProfileLanguage = 'id' | 'en';

const TEXT = {
  title: { id: 'Profil pengguna', en: 'User profile' },
  subtitle: { id: 'Seluruh data profil tidak bisa diubah kecuali kata sandi', en: 'All profile information is read-only except the password.' },
  name: { id: 'Nama', en: 'Name' },
  department: { id: 'Departemen', en: 'Department' },
  position: { id: 'Posisi', en: 'Position' },
  account: { id: 'Akun', en: 'Account' },
  phone: { id: 'Nomor telepon', en: 'Phone number' },
  password: { id: 'Kata Sandi', en: 'Password' },
  changePassword: { id: 'Ganti Kata Sandi?', en: 'Change Password?' },
  enterNewPassword: { id: 'Silakan masukkan dan konfirmasi kata sandi baru Anda.', en: 'Please enter and confirm your new password.' },
  newPassword: { id: 'Kata sandi baru', en: 'New Password' },
  confirmPassword: { id: 'Konfirmasi kata sandi', en: 'Confirm Password' },
  back: { id: 'Kembali', en: 'BACK' },
  confirm: { id: 'KONFIRMASI', en: 'CONFIRM' },
  showPassword: { id: 'Tampilkan kata sandi', en: 'Show password' },
  hidePassword: { id: 'Sembunyikan kata sandi', en: 'Hide password' },
  success: { id: 'Password berhasil diubah; silakan gunakan password baru untuk login.', en: 'Your password has been successfully changed; please use the new password to log in' },
  'Good Morning': { id: 'Selamat Pagi', en: 'Good Morning' },
  'Good Afternoon': { id: 'Selamat Siang', en: 'Good Afternoon' },
  'Good Evening': { id: 'Selamat Malam', en: 'Good Evening' },
} as const;

// Pesan error per kode dari /api/user-profile dan /api/user-profile/password.
const ERRORS: Record<string, { id: string; en: string }> = {
  AUTH_REQUIRED: { id: 'Silakan masuk untuk melanjutkan.', en: 'Please log in to continue.' },
  FORBIDDEN: { id: 'Akun ini tidak memiliki akses ke modul ini.', en: 'This account does not have access to this module.' },
  INVALID_BODY: { id: 'Permintaan tidak valid. Silakan coba lagi.', en: 'Request body must be valid JSON.' },
  NEW_PASSWORD_REQUIRED: { id: 'Password baru wajib diisi.', en: 'New password are required.' },
  PASSWORD_POLICY_INVALID: { id: 'Kata sandi harus terdiri dari 8 sampai 15 karakter serta mengandung huruf, angka, dan karakter khusus.', en: 'Password must be 8 to 15 characters long and include letters, numbers, and special characters.' },
  AIVEN_LOOKUP_FAILED: { id: 'Akun tidak dapat diperiksa. Silakan coba lagi.', en: 'Account could not be checked. Please try again.' },
  REGISTER_NOT_FOUND: { id: 'Akun untuk login ini tidak ditemukan.', en: 'No matching account was found for this login.' },
  ACCOUNT_INACTIVE: { id: 'Akun ini tidak aktif. Hubungi HR Admin.', en: 'This account is inactive. Contact HR Admin.' },
  PASSWORD_REUSED: { id: 'Anda baru saja menggunakan password ini. Gunakan password lain.', en: 'You used this password recently, Try a different password' },
  CONFIRM_PASSWORD_REQUIRED: { id: 'Konfirmasi password wajib diisi.', en: 'Confirm password are required.' },
  PASSWORD_MISMATCH: { id: 'Konfirmasi password tidak cocok dengan password baru.', en: 'The confirmed password does not match the new password.' },
  PASSWORD_UPDATE_FAILED: { id: 'Password tidak dapat diperbarui. Silakan coba lagi.', en: 'Password could not be updated. Please try again.' },
  SERVICE_UNAVAILABLE: { id: 'Layanan sedang tidak tersedia. Silakan coba lagi nanti.', en: 'The service is unavailable. Please try again later.' },
  PROFILE_NOT_FOUND: { id: 'Profil untuk login ini tidak ditemukan.', en: 'No matching profile was found for this login.' },
  PROFILE_LOOKUP_FAILED: { id: 'Data profil tidak dapat dimuat. Silakan coba lagi.', en: 'Profile data could not be loaded. Please try again.' },
};

// Nama departemen & posisi dalam bahasa Indonesia, mengikuti terjemahan Andima-SMKI (lib/i18n/messages.ts).
// "Director of Finance, Accounting & Digital Transformation" hanya ada di web gabungan, jadi terjemahannya baru.
const ORG_NAMES_ID: Record<string, string> = {
  'Human Capital & Culture': 'Sumber Daya Manusia & Budaya',
  'Information Technology': 'Teknologi Informasi',
  'Finance, Accounting & Tax': 'Keuangan, Akuntansi & Pajak',
  'Commercial & Customer Success': 'Komersial & Kesuksesan Pelanggan',
  'Director': 'Direktur',
  'Director of Finance, Accounting & Digital Transformation': 'Direktur Keuangan, Akuntansi & Transformasi Digital',
  'HR Manager': 'Manajer SDM',
  'Associate Officer': 'Petugas Asosiet',
  'Accounting Associate': 'Asosiet Akuntansi',
  'Manager of Accounting': 'Manajer Akuntansi',
  'Cash Manager': 'Manajer Kas',
  'Cash Associate': 'Asosiet Kas',
  'Tax Manager': 'Manajer Pajak',
  'Tax Associate': 'Asosiet Pajak',
  'Billing': 'Penagihan',
  'Sales Administration Associate': 'Asosiet Administrasi Penjualan',
  'Sales Executive': 'Eksekutif Penjualan',
  'Manager of Customer Success': 'Manajer Kesuksesan Pelanggan',
  'Field Agent': 'Petugas Lapangan',
};

/** Nama departemen/posisi sesuai bahasa; nama yang tidak ada di daftar ditampilkan apa adanya. */
export function orgName(language: ProfileLanguage, name: string) {
  const clean = name.trim();
  return language === 'id' ? ORG_NAMES_ID[clean] ?? clean : clean;
}

export type ProfileTextKey = keyof typeof TEXT;

export function profileText(language: ProfileLanguage, key: ProfileTextKey) {
  return TEXT[key][language];
}

/** Pesan error berdasarkan kode; kode tak dikenal memakai cadangan (fallback). */
export function profileError(language: ProfileLanguage, code: string | undefined, fallback: keyof typeof ERRORS) {
  return (code && ERRORS[code] ? ERRORS[code] : ERRORS[fallback])[language];
}
