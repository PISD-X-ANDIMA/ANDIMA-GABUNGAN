'use client';

import UserProfileContent from '@/components/user-profile/UserProfileContent';
import { useLanguage } from '@/modules/crm/lib/i18n/LanguageContext';

// Profil pengguna CRM (sama seperti profil MID); sidebar & header CRM dari app/crm/layout.tsx.
export default function CrmProfilePage() {
  const { language } = useLanguage();
  return <UserProfileContent language={language} passwordHref="/crm/profile/update-password" />;
}
