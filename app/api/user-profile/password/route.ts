import { getPrisma } from '@/lib/db/prisma';
import { checkModuleAccess } from '@/lib/module-access';
import { LANDING_MODULE_ORDER } from '@/lib/landing-modules';

export const runtime = 'nodejs';

// Ganti kata sandi dari profil untuk modul HRMS, CRM, dan CCR. Aturan, pesan, dan kode error sama dengan
// /api/mid/profile-password (salinan /api/password-reset2 Andima-MID), tanpa batas 30 hari.
// Hanya memperbarui b2_register di Aiven; kata sandi disimpan bcrypt (pgcrypto), sama seperti login & registrasi.

const PASSWORD_STRONG_REGEX = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>/?]).+$/;

function fail(error: string, status: number, code?: string) {
  return Response.json({ error, ...(code ? { code } : {}) }, {
    status,
    headers: { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' },
  });
}

export async function POST(request: Request) {
  // Wajib token Bearer (bukan hanya cookie), sama seperti MID, supaya form dari situs lain tidak bisa memakai sesi.
  const token = request.headers.get('authorization')?.match(/^Bearer\s+(\S+)$/i)?.[1];
  if (!token) return fail('Please log in to change your password.', 401, 'AUTH_REQUIRED');

  let body: { newPassword?: unknown; confirmPassword?: unknown };
  try {
    body = await request.json() as typeof body;
  } catch {
    return fail('Request body must be valid JSON.', 400, 'INVALID_BODY');
  }

  const password = typeof body.newPassword === 'string' ? body.newPassword : '';
  const confirmPassword = typeof body.confirmPassword === 'string' ? body.confirmPassword : '';
  if (!password) return fail('New password are required.', 400, 'NEW_PASSWORD_REQUIRED');
  const passwordForPolicy = password.trim();
  if (
    passwordForPolicy.length < 8
    || passwordForPolicy.length > 15
    || !PASSWORD_STRONG_REGEX.test(passwordForPolicy)
  ) {
    return fail('Password must be 8 to 15 characters long and include letters, numbers, and special characters.', 400, 'PASSWORD_POLICY_INVALID');
  }

  try {
    const access = await checkModuleAccess(request, LANDING_MODULE_ORDER);
    if (!access.ok) {
      if (access.status === 401) return fail('Please log in to change your password.', 401, 'AUTH_REQUIRED');
      return fail(access.message, access.status, access.status === 403 ? 'FORBIDDEN' : 'SERVICE_UNAVAILABLE');
    }
    const { authUserId } = access.user;
    const email = access.user.email.trim().toLowerCase();

    let register: { id: string; is_active: boolean | null; same_password: boolean | null } | undefined;
    try {
      const rows = await getPrisma().$queryRaw<NonNullable<typeof register>[]>`
        SELECT
          id::text AS id,
          is_active,
          CASE WHEN password LIKE ${'$2%'} THEN password = crypt(${password}, password) ELSE password = ${password} END AS same_password
        FROM public.b2_register
        WHERE auth_user_id = ${authUserId}::uuid
          AND lower(email) = ${email}
        LIMIT 1
      `;
      register = rows[0];
    } catch (lookupError) {
      console.error('User profile password account lookup failed.', {
        error: lookupError instanceof Error ? lookupError.name : 'unknown',
      });
      return fail('Account could not be checked. Please try again.', 503, 'AIVEN_LOOKUP_FAILED');
    }
    if (!register) return fail('No matching account was found for this login.', 404, 'REGISTER_NOT_FOUND');
    if (register.is_active === false) return fail('This account is inactive. Contact HR Admin.', 403, 'ACCOUNT_INACTIVE');
    if (register.same_password) {
      return fail('You used this password recently, Try a different password', 409, 'PASSWORD_REUSED');
    }
    if (!confirmPassword) return fail('Confirm password are required.', 400, 'CONFIRM_PASSWORD_REQUIRED');
    if (password !== confirmPassword) {
      return fail('The confirmed password does not match the new password.', 400, 'PASSWORD_MISMATCH');
    }

    let updated: { id: string } | undefined;
    try {
      const rows = await getPrisma().$queryRaw<{ id: string }[]>`
        UPDATE public.b2_register
        SET password = crypt(${password}, gen_salt('bf'))
        WHERE id = ${register.id}::uuid
          AND auth_user_id = ${authUserId}::uuid
        RETURNING id::text AS id
      `;
      updated = rows[0];
    } catch (updateError) {
      console.error('User profile password update failed.', {
        error: updateError instanceof Error ? updateError.name : 'unknown',
      });
      return fail('Password could not be updated. Please try again.', 500, 'PASSWORD_UPDATE_FAILED');
    }
    if (!updated) return fail('Password could not be updated. Please try again.', 500, 'PASSWORD_UPDATE_FAILED');

    return Response.json({ ok: true }, {
      headers: { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' },
    });
  } catch {
    console.error('User profile password change service failed.');
    return fail('Password change service is unavailable. Please try again later.', 500, 'SERVICE_UNAVAILABLE');
  }
}
