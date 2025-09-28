import { NextResponse } from 'next/server';
import { adminListPayouts } from '@/lib/db';
export async function GET(){ const items = await adminListPayouts(); return NextResponse.json({ ok:true, payouts: items }); }
