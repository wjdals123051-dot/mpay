import { NextResponse } from 'next/server';
import { adminListUsers } from '@/lib/db';
export async function GET(){ const users = await adminListUsers(); return NextResponse.json({ ok:true, users }); }
