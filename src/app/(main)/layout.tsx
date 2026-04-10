'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Home, MessageSquare, Users, Heart, BookOpen, TrendingUp, Settings, Bell, Search, LogOut } from 'lucide-react';
import { authService } from '@/lib/services/authService';
import { useAuthStore } from '@/store/authStore';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const logout = useAuthStore((state) => state.logout);
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await authService.logout();
      logout();
      router.push('/login');
    } catch (error) {
      console.error('Logout failed', error);
      logout(); // Force local logout anyway
      router.push('/login');
    }
  };

  const navItems = [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Chat', href: '/chat', icon: MessageSquare },
    { name: 'Professionals', href: '/professionals', icon: Users },
    { name: 'Mood', href: '/mood', icon: Heart },
    { name: 'Journal', href: '/journal', icon: BookOpen },
    { name: 'Growth', href: '/growth', icon: TrendingUp },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-surface flex flex-col md:flex-row">
      {/* Sidebar for Desktop */}
      <aside className="w-64 border-r border-surface-container hidden md:flex flex-col bg-[#FFF9F0]">
        <div className="p-8 pb-4">
          <div className="font-headline text-2xl font-black text-primary tracking-tighter mb-10 flex items-center gap-2">
            <LeafIcon />
            Palora
          </div>
        </div>
        
        <nav className="flex-1 px-4 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            
            return (
              <Link 
                key={item.name} 
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-bold ${
                  isActive 
                    ? 'bg-primary text-on-primary tinted-shadow' 
                    : 'text-on-surface-variant hover:bg-surface-container-low hover:text-primary'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-on-primary' : 'text-on-surface-variant'}`} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Logout at bottom of sidebar */}
        <div className="p-4 mt-auto">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-on-surface-variant hover:bg-destructive/10 hover:text-destructive transition-all duration-200 font-bold"
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden bg-surface">
        {/* Top Navigation Bar */}
        <header className="h-20 bg-white flex items-center justify-between px-8 border-b border-surface-container z-10 hidden md:flex">
          <div className="flex-1"></div>
          <div className="flex items-center space-x-6">
            <div className="relative">
              <Search className="w-5 h-5 text-on-surface-variant absolute left-3 top-1/2 transform -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-surface-container-lowest border border-surface-container focus:border-primary focus:ring-1 focus:ring-primary rounded-full pl-10 pr-4 py-2 text-sm w-64 transition-all focus:w-80"
              />
            </div>
            <button className="relative text-on-surface-variant hover:text-primary transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full"></span>
            </button>
            <div 
              className="w-10 h-10 rounded-full bg-surface-container border-2 border-primary overflow-hidden cursor-pointer active:scale-95 transition-transform"
              onClick={handleLogout} // Simple logout on avatar click for now
              title="Logout"
            >
              <img src="https://i.pravatar.cc/150?img=32" alt="User avatar" className="w-full h-full object-cover" />
            </div>
          </div>
        </header>
        
        <main className="flex-1 overflow-y-auto w-full relative pb-28 md:pb-0">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 w-full bg-white border-t border-surface-container pb-safe z-50 rounded-t-2xl shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
        <div className="flex justify-around items-center h-20 px-2">
          {navItems.slice(0, 5).map((item, index) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            
            if (item.name === 'Mood') {
              return (
                <Link key={item.name} href={item.href} className="flex flex-col items-center justify-center -mt-8">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary to-[#4ECDC4] rounded-full flex items-center justify-center text-white tinted-shadow shadow-lg shadow-primary/30 active:scale-95 transition-transform">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className={`text-[10px] mt-1 font-bold ${isActive ? 'text-primary' : 'text-on-surface-variant'}`}>{item.name}</span>
                </Link>
              );
            }
            
            return (
              <Link key={item.name} href={item.href} className="flex flex-col items-center justify-center w-16 group">
                <Icon className={`w-6 h-6 mb-1 transition-all ${isActive ? 'text-primary' : 'text-on-surface-variant group-hover:text-primary/70'}`} />
                <span className={`text-[10px] font-bold ${isActive ? 'text-primary' : 'text-on-surface-variant'}`}>{item.name}</span>
                {isActive && <div className="w-1 h-1 bg-primary rounded-full mt-1"></div>}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

function LeafIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 22C12 22 20 18 20 12C20 6 12 2 12 2C12 2 4 6 4 12C4 18 12 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 22V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 16L16 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
