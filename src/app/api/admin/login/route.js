import { NextResponse } from 'next/server';
import { logIn, logOut, passwordMatches } from '../../../../lib/auth';
import { tooMany } from '../../../../lib/limit';

export async function POST(request) {
  if (tooMany(request, 'login', 8, 15)) return NextResponse.json({ message: 'Too many tries. Wait 15 minutes.' }, { status: 429 });
  const input = await request.json().catch(() => null);
  if (!passwordMatches(input?.password ?? '')) {
    await new Promise((done) => setTimeout(done, 700));
    return NextResponse.json({ message: 'Wrong password.' }, { status: 401 });
  }
  await logIn();
  return NextResponse.json({ done: true });
}

export async function DELETE() {
  await logOut();
  return NextResponse.json({ done: true });
}
