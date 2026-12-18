import { getPrisma } from '@/lib/db/prisma';
import { checkModuleAccess } from '@/lib/module-access';
import { LANDING_MODULE_ORDER } from '@/lib/landing-modules';

export const runtime = 'nodejs';

// Profil pengguna untuk modul HRMS, CRM, dan CCR (sama seperti /api/mid/profile, salinan /api/profile Andima-MID).
// Data dari b2_register Aiven; id login (auth_user_id) dari token HRMS. Akses: akun login aktif dengan modul apa pun.

type ProfileRow = {
  full_name: string | null;
  email: string | null;
  phone: string | null;
  position_id: string | null;
  position: string | null;
  department: string | null;
};

function fail(error: string, status: number, code?: string) {
  return Response.json({ error, ...(code ? { code } : {}) }, {
    status,
    headers: { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' },
  });
}

export async function GET(request: Request) {
  const access = await checkModuleAccess(request, LANDING_MODULE_ORDER);
  if (!access.ok) {
    if (access.status === 401) return fail('Please log in to view your profile.', 401, 'AUTH_REQUIRED');
    return fail(access.message, access.status, access.status === 403 ? 'FORBIDDEN' : 'SERVICE_UNAVAILABLE');
  }
  const { authUserId } = access.user;
  const email = access.user.email.trim().toLowerCase();

  try {
    const rows = await getPrisma().$queryRaw<ProfileRow[]>`
      SELECT
        r.full_name,
        r.email,
        r.phone,
        r.position_id::text AS position_id,
        p.title AS position,
        d.name AS department
      FROM public.b2_register AS r
      LEFT JOIN public.d3_positions AS p ON p.id::text = r.position_id::text
      LEFT JOIN public.d3_departments AS d ON d.id::text = r.departement_id::text
      WHERE r.auth_user_id = ${authUserId}::uuid
        AND lower(r.email) = ${email}
      LIMIT 1
    `;
    const profile = rows[0];
    if (!profile) return fail('No matching profile was found for this login.', 404, 'PROFILE_NOT_FOUND');

    return Response.json({ profile }, {
      headers: { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' },
    });
  } catch (error) {
    console.error('User profile Aiven lookup failed.', {
      error: error instanceof Error ? error.name : 'unknown',
    });
    return fail('Profile data could not be loaded. Please try again.', 503, 'PROFILE_LOOKUP_FAILED');
  }
}
