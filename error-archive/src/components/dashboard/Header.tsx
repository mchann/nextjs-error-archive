'use client';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useSession, signOut } from 'next-auth/react'; 
import { Search, Bell } from 'lucide-react';
import ThemeSwitcher from '@/components/dashboard/ThemeSwitcher';

export default function Header() {
  const { data: session } = useSession();
  const userName = session?.user?.name || 'Developer';
  const userImage = session?.user?.image || '';

  return (
    <header className="h-24 px-8 border-b border-border flex items-center justify-between bg-background shrink-0">
      <div>
        <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
          Hello, {userName}
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Here is your error overview and recent logs
        </p>
      </div>

      <div className="flex items-center gap-4">
        <ThemeSwitcher />

        <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors">
          <Search className="w-5 h-5" />
        </button>
        
        <button className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-destructive rounded-full"></span>
        </button>

        {/* --- Dropdown Profil Baru --- */}
        <DropdownMenu>
          <DropdownMenuTrigger className="outline-none">
            <div className="w-10 h-10 rounded-full bg-primary/10 border border-border overflow-hidden ml-2 cursor-pointer flex-shrink-0">
              {userImage ? (
                <img src={userImage} alt="Profile" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-primary font-bold">
                  {userName.charAt(0)}
                </div>
              )}
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuItem onClick={() => window.location.href = '/profile'}>
              My Profile
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => signOut()}>
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}