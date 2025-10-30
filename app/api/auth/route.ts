import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({ username: '', password: '' }));
  const { password } = body ?? {};
  const expected = process.env.AUTH_PASSWORD;

  if (!expected) {
    return NextResponse.json({ message: 'Server not configured' }, { status: 500 });
  }

  if (password !== expected) {
    return NextResponse.json({ message: 'Credenciais inválidas' }, { status: 401 });
  }

  cookies().set('session', 'ok', {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });

  return NextResponse.json({ ok: true });
}

import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const { password } = body as { password?: string };

  const valid = password && password === process.env.AUTH_PASSWORD;

  if (!valid) {
    return NextResponse.json({ message: 'Credenciais inválidas' }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true }, { status: 200 });
  // simple session cookie
  res.cookies.set('session', 'true', { httpOnly: false, sameSite: 'lax', path: '/', maxAge: 60 * 60 * 24 });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set('session', '', { path: '/', maxAge: 0 });
  return res;
}


