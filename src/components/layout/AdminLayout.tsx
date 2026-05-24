import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { ToastContainer } from '../ui/Toast';
import { useApp } from '../../context/AppContext';
import { cn } from '../../utils/cn';

interface AdminLayoutProps {
  title: string;
  breadcrumbs?: { label: string; path?: string }[];
}

export const AdminLayout: React.FC<AdminLayoutProps & { children?: React.ReactNode }> = ({
  title, breadcrumbs, children
}) => {
  const { sidebarCollapsed } = useApp();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
      <Sidebar />
      <div className={cn(
        'flex-1 flex flex-col min-h-screen transition-all duration-300',
        sidebarCollapsed ? 'lg:ml-[70px]' : 'lg:ml-64'
      )}>
        <Header title={title} breadcrumbs={breadcrumbs} />
        <main className="flex-1 p-4 sm:p-6">
          {children || <Outlet />}
        </main>
      </div>
      <ToastContainer />
    </div>
  );
};
