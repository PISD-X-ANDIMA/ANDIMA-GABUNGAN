'use client';

import Header from '@/modules/ccr/components/Header';
import UserProfileContent from '@/components/user-profile/UserProfileContent';
import { useLanguage } from '@/modules/ccr/lib/i18n/LanguageContext';

// Profil pengguna CCR (sama seperti profil MID); sidebar CCR dari app/ccr/layout.tsx, header CCR di sini.
export default function CcrProfilePage() {
  const { language } = useLanguage();
  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans">
      <div className="flex min-h-screen flex-col">
        <Header pageName={language === 'id' ? 'Profil Pengguna' : 'User Profile'} />
        <main className="w-full flex-1">
          <UserProfileContent language={language} passwordHref="/ccr/profile/update-password" />
        </main>
      </div>
    </div>
  );
}
