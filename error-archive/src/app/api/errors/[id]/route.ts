import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import dbConnect from '@/lib/db';
import ErrorLog from '@/models/ErrorLog';

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> } 
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user || !(session.user as any).id) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params; 
    await dbConnect();
    
    const deletedError = await ErrorLog.findOneAndUpdate(
      { _id: id, userId: (session.user as any).id },
      { $set: { isDeleted: true } },
      { returnDocument: 'after' }
    );

    if (!deletedError) {
      return NextResponse.json({ success: false, message: 'Data tidak ditemukan' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Error dipindahkan ke tempat sampah' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Gagal menghapus' }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> } 
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user || !(session.user as any).id) {
      return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params; 
    const body = await request.json();
    await dbConnect();

    const updatedError = await ErrorLog.findOneAndUpdate(
      { _id: id, userId: (session.user as any).id },
      { $set: body },
      { returnDocument: 'after' } 
    );

    if (!updatedError) {
      return NextResponse.json({ success: false, message: 'Data tidak ditemukan' }, { status: 404 });
    }

    return NextResponse.json({ success: true, data: updatedError }, { status: 200 });
  } catch (error) {
    console.error('Error PUT /api/errors/[id]:', error);
    return NextResponse.json({ success: false, message: 'Gagal mengupdate data' }, { status: 500 });
  }
}