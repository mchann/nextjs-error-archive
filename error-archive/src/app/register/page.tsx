import RegisterForm from '@/components/auth/RegisterForm';
import BrandingPanel from '@/components/auth/BrandingPanel';

export default function RegisterPage() {
  return (
    <div className="flex h-screen w-full bg-background">
      <div className="flex-1 flex items-center justify-center p-8 lg:p-16">
        <RegisterForm />
      </div>
      <BrandingPanel />
    </div>
  );
}