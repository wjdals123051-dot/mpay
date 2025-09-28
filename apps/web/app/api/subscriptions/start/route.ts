import { NextRequest, NextResponse } from 'next/server';
import { getUserBySession, startSubscription } from '@/lib/db';

export async function POST(req: NextRequest){
  const token = req.cookies.get('session')?.value;
  const user = await getUserBySession(token);
  if(!user) return NextResponse.json({error:'unauthorized'},{status:401});
  const { weeklyBtc } = await req.json();
  const weeklySats = Math.floor((weeklyBtc||0) * 1e8);
  await startSubscription(user.id, weeklySats);
  return NextResponse.json({ ok:true });
}
