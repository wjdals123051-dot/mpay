import { NextRequest, NextResponse } from 'next/server';
import { getUserBySession, ensureBtcWallet } from '@/lib/db';

export async function POST(req: NextRequest){
  const token = req.cookies.get('session')?.value;
  const user = await getUserBySession(token);
  if(!user) return NextResponse.json({error:'unauthorized'},{status:401});
  const w = await ensureBtcWallet(user.id);
  return NextResponse.json({ ok:true, wallet: w });
}
