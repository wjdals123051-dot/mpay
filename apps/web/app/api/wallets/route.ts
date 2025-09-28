import { NextRequest, NextResponse } from 'next/server';
import { getUserBySession, listWallets } from '@/lib/db';

export async function GET(req: NextRequest){
  const token = req.cookies.get('session')?.value;
  const user = await getUserBySession(token);
  if(!user) return NextResponse.json({error:'unauthorized'},{status:401});
  const ws = await listWallets(user.id);
  return NextResponse.json({ ok:true, wallets: ws });
}
