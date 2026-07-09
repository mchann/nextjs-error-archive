import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import dbConnect from '@/lib/db'; 
import ErrorLog from '@/models/ErrorLog';
import User from '@/models/User';

export async function POST(request: Request) {
  try {
    await dbConnect();
    let userId = null;

    const authHeader = request.headers.get('Authorization');
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      const user = await User.findOne({ apiToken: token });
      if (user) {
        userId = user._id.toString();
      }
    }

    if (!userId) {
      const session = await getServerSession(authOptions);
      if (session?.user && (session.user as any).id) {
        userId = (session.user as any).id;
      }
    }

    if (!userId) {
      return NextResponse.json({ success: false, message: 'Unauthorized: Sesi atau Token tidak valid' }, { status: 401 });
    }

    const body = await request.json();

    const errorDataToSave = {
      title: body.title || 'Error dari VS Code',
      category: body.category || 'Uncategorized', // Otomatis diisi agar lolos validasi "required: true"
      errorMessage: body.errorMessage || body.message || 'Tidak ada pesan error', // Mengakomodasi "errorMessage"
      solution: body.solution || '',
      status: body.status || 'Unsolved',
      imageUrl: body.imageBase64 || '', 
      userId: userId,
    };
    
    const newError = await ErrorLog.create(errorDataToSave);
    return NextResponse.json({ success: true, data: newError }, { status: 201 });

  } catch (error: any) {
    console.error('Error Database:', error.message);
    return NextResponse.json({ success: false, message: `Gagal menyimpan: ${error.message}` }, { status: 400 });
  }
}
