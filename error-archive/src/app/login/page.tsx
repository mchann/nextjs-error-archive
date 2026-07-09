import LoginForm from '@/components/auth/LoginForm';
import BrandingPanel from '@/components/auth/BrandingPanel';

export default function LoginPage() {
  return (
    <div className="flex h-screen w-full bg-background">
      <div className="flex-1 flex items-center justify-center p-8 lg:p-16">
        <LoginForm />
      </div>
      <BrandingPanel />
    </div>
  );
}