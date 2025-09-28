import { NextRequest, NextResponse } from 'next/server';
import { settleOrder, getUserBySession } from '@/lib/db';

export async function POST(req: NextRequest){
  const token = req.cookies.get('session')?.value;
  const user = await getUserBySession(token);
  if(!user) return NextResponse.json({error:'unauthorized'},{status:401});
  const { orderId } = await req.json();
  const order = await settleOrder(orderId);
  return NextResponse.json({ ok:true, order });
}
