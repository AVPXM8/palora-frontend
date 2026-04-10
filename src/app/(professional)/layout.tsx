'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Leaf, LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

export default function ProfessionalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { logout } = useAuth(false); // don't strict-enforce for demo

  return (
    <div className="min-h-screen bg-surface">
      <nav className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-md shadow-sm h-16 px-8 flex justify-between items-center border-b border-outline/10">
        <Link href="/" className="flex items-center gap-2 text-primary font-bold text-xl">
          <Leaf className="w-6 h-6" /> Palora Pro
        </Link>
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={logout} className="text-on-surface-variant hover:text-destructive transition-colors">
            <LogOut className="w-5 h-5 mr-2" /> Sign Out
          </Button>
        </div>
      </nav>
      {children}
    </div>
  );
}
