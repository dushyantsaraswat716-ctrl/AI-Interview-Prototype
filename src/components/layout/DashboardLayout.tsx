import { ReactNode } from 'react';
import { Navbar } from './Navbar';
import { FloatingParticles } from '../common/FloatingParticles';

interface DashboardLayoutProps {
  children: ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen bg-dark-1000">
      <FloatingParticles />
      <Navbar />
      <main className="pt-24 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {children}
      </main>
    </div>
  );
}
