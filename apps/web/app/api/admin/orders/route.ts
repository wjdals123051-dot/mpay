import { NextResponse } from 'next/server';
import { adminListOrders } from '@/lib/db';
export async function GET(){ const items = await adminListOrders(); return NextResponse.json({ ok:true, orders: items }); }
