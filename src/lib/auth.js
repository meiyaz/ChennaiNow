// Admin login: one password from the ADMIN_PASSWORD setting, kept as a signed cookie for 12 hours

import { createHash, createHmac, timingSafeEqual } from 'crypto';
import { cookies } from 'next/headers';

const COOKIE = 'chennainow_admin';
const HOURS = 12;

const password = () => process.env.ADMIN_PASSWORD || '';
export const adminReady = () => password().length >= 10;

const digest = (text) => createHash('sha256').update(text).digest();
const sign = (text) => createHmac('sha256', digest('chennainow:' + password())).update(text).digest('hex');

export const passwordMatches = (given) => adminReady() && timingSafeEqual(digest(String(given)), digest(password()));

export async function logIn() {
  const expires = String(Date.now() + HOURS * 60 * 60 * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    sameSite: 'strict',
    secure: Boolean(process.env.VERCEL),
    maxAge: HOURS * 60 * 60,
    path: '/',
  });
}

export async function logOut() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  if (!adminReady()) return false;
  const [expires = '', signature = ''] = ((await cookies()).get(COOKIE)?.value || '').split('.');
  const wanted = sign(expires);
  return signature.length === wanted.length && timingSafeEqual(Buffer.from(signature), Buffer.from(wanted)) && Number(expires) > Date.now();
}
