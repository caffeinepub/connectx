import { ReactNode } from 'react';
import Sidebar from '../components/navigation/Sidebar';

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="min-h-screen flex gradient-bg">
      <Sidebar />
      <main className="flex-1 lg:ml-64 p-4 md:p-6 lg:p-8">
        {children}
      </main>
    </div>
  );
}
