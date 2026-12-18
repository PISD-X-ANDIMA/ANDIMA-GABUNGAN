'use client';

import UserUpdatePassword from '@/components/user-profile/UserUpdatePassword';
import { useLanguage } from '@/modules/ccr/lib/i18n/LanguageContext';

// Ganti kata sandi dari profil CCR (sama seperti profil MID). Setelah sukses kembali ke /ccr/profile.
export default function CcrUpdatePasswordPage() {
  const { language } = useLanguage();
  return <UserUpdatePassword language={language} profileHref="/ccr/profile" />;
}
