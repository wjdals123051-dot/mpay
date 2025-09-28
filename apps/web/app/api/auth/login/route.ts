import { NextRequest, NextResponse } from 'next/server';
import { findUserByCredentials, createSession } from '@/lib/db';

export async function POST(req: NextRequest){
  const { username, password } = await req.json();
  const user = await findUserByCredentials(username, password);
  if(!user) return NextResponse.json({error:'invalid_credentials'},{status:401});
  const token = await createSession(user.id);
  const res = NextResponse.json({ ok:true });
  res.cookies.set('session', token, { httpOnly: true, sameSite: 'lax', path: '/', secure: process.env.NODE_ENV==='production' });
  return res;
}
