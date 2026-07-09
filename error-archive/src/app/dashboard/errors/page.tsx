import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { redirect } from 'next/navigation';
import dbConnect from '@/lib/db';
import ErrorLog from '@/models/ErrorLog';
import MyErrorsClient from '@/components/dashboard/MyErrorsClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function MyErrorsPage() {
  const session = await getServerSession(authOptions);
  
  if (!session) {
    redirect('/'); 
  }

  await dbConnect();
  
 const rawErrors = await ErrorLog.find({ userId: (session.user as any).id })
    .sort({ createdAt: -1 })
    .lean();
  
  const errors = rawErrors.map((err: any) => ({
    ...err,
    _id: err._id.toString(),
    createdAt: err.createdAt ? err.createdAt.toISOString() : null,
  }));

  return <MyErrorsClient initialErrors={errors} />;
}