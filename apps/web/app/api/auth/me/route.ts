import { NextRequest, NextResponse } from 'next/server';
import { getUserBySession } from '@/lib/db';

export async function GET(req: NextRequest){
  const token = req.cookies.get('session')?.value;
  const user = await getUserBySession(token);
  if(!user) return NextResponse.json({ ok:false },{status:401});
  return NextResponse.json({ ok:true, user: { id: user.id, username: user.username, fullName: user.fullName } });
}
