import { NextRequest, NextResponse } from 'next/server';
import { getUserBySession, createOrderBank } from '@/lib/db';
import { getBankFee, getBtcRateKRW } from '@/lib/fees';

export async function POST(req: NextRequest){
  const token = req.cookies.get('session')?.value;
  const user = await getUserBySession(token);
  if(!user) return NextResponse.json({error:'unauthorized'},{status:401});
  const { method, amountKrw } = await req.json();
  if(method!=='BANK') return NextResponse.json({error:'only BANK supported in demo'},{status:400});
  const feeKrw = getBankFee(amountKrw);
  const rate = await getBtcRateKRW();
  const receiveSats = Math.floor((amountKrw / rate) * 1e8);
  const order = await createOrderBank(user.id, amountKrw, feeKrw, rate, receiveSats);
  return NextResponse.json({ ok:true, order });
}
