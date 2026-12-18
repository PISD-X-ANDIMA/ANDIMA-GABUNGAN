'use client';

import AppHeader from '@/components/AppHeader';
import UserProfileContent from '@/components/user-profile/UserProfileContent';
import { useLanguage } from '@/components/i18n/LanguageProvider';
import { pageBgClass } from '@/components/ui/styles';

// Profil pengguna HRMS (sama seperti profil MID); sidebar HRMS dari components/AppShell.tsx.
// Klik profil di navbar HRMS (D1–D4) membuka halaman ini. Halaman profil D4 lama (/profile) tetap ada.
export default function HrmsUserProfilePage() {
  const { language } = useLanguage();
  return (
    <main className={`min-h-screen ${pageBgClass} text-slate-900`}>
      <AppHeader pageTitle={language === 'id' ? 'Profil Pengguna' : 'User Profile'} />
      <UserProfileContent language={language} passwordHref="/user-profile/update-password" />
    </main>
  );
}
