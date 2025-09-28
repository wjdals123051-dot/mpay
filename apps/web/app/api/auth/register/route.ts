import { NextRequest, NextResponse } from 'next/server';
import { createUser } from '@/lib/db';

export async function POST(req: NextRequest){
  const body = await req.json();
  const required = ['username','password','fullName','phone','accountHolder','accountNumber','bank','dob','country'];
  for(const k of required){ if(!body[k]) return NextResponse.json({error:`missing ${k}`},{status:400}); }
  const user = await createUser(body);
  return NextResponse.json({ ok:true, id: user.id });
}
