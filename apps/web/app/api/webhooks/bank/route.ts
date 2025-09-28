import { NextRequest, NextResponse } from 'next/server';
import { markOrderPaid } from '@/lib/db';

export async function POST(req: NextRequest){
  const { reference } = await req.json();
  const order = await markOrderPaid(reference);
  return NextResponse.json({ ok:true, order });
}
