'use client';

import UserUpdatePassword from '@/components/user-profile/UserUpdatePassword';
import { useLanguage } from '@/modules/crm/lib/i18n/LanguageContext';

// Ganti kata sandi dari profil CRM (sama seperti profil MID). Setelah sukses kembali ke /crm/profile.
export default function CrmUpdatePasswordPage() {
  const { language } = useLanguage();
  return <UserUpdatePassword language={language} profileHref="/crm/profile" />;
}
