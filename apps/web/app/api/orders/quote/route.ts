import { NextRequest, NextResponse } from 'next/server';
import { getUserBySession } from '@/lib/db';
import { getBankFee, getBtcRateKRW } from '@/lib/fees';

export async function POST(req: NextRequest){
  const token = req.cookies.get('session')?.value;
  const user = await getUserBySession(token);
  if(!user) return NextResponse.json({error:'unauthorized'},{status:401});
  const { method, amountKrw } = await req.json();
  if(method!=='BANK') return NextResponse.json({error:'only BANK supported in demo'},{status:400});
  if(!amountKrw || amountKrw<=0) return NextResponse.json({error:'invalid amount'},{status:400});
  const feeKrw = getBankFee(amountKrw);
  const rate = await getBtcRateKRW();
  const receiveSats = Math.floor((amountKrw / rate) * 1e8);
  return NextResponse.json({ ok:true, feeKrw, totalDueKrw: amountKrw+feeKrw, rateBtcKrw: rate, receiveSats });
}
