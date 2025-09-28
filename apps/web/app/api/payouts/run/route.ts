import { NextResponse } from 'next/server';
import { runDuePayouts } from '@/lib/db';

export async function POST(){
  const out = await runDuePayouts();
  return NextResponse.json({ ok:true, ...out });
}
