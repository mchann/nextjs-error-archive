import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { nanoid } from 'nanoid';
import dbConnect from '@/lib/db';
import User from '@/models/User';

export async function POST() {
  const session = await getServerSession();
  
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  await dbConnect();
  const newToken = nanoid(32);
  
  await User.findOneAndUpdate(
    { email: session.user.email },
    { apiToken: newToken }
  );

  return NextResponse.json({ token: newToken });
}