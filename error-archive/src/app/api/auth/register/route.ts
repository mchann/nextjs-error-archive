import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/db';
import User from '@/models/User';

export async function POST(req: Request) {
  const { name, email, password } = await req.json();
  await dbConnect();

  const existingUser = await User.findOne({ email });
  if (existingUser) return NextResponse.json({ message: 'Email sudah ada' }, { status: 400 });

  const hashedPassword = await bcrypt.hash(password, 10);
  await User.create({ name, email, password: hashedPassword, role: 'developer' });

  return NextResponse.json({ message: 'User berhasil dibuat' }, { status: 201 });
}