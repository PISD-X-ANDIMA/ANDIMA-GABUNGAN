'use client';

import UserUpdatePassword from '@/components/user-profile/UserUpdatePassword';
import { useLanguage } from '@/components/i18n/LanguageProvider';

// Ganti kata sandi dari profil HRMS (sama seperti profil MID). Setelah sukses kembali ke /user-profile.
export default function HrmsUpdatePasswordPage() {
  const { language } = useLanguage();
  return <UserUpdatePassword language={language} profileHref="/user-profile" />;
}
