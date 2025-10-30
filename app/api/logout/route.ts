import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function POST() {
  cookies().set('session', '', { path: '/', maxAge: 0 });
  return NextResponse.json({ ok: true });
}


