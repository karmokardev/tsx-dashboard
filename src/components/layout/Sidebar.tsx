import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Users, Package, Tag, ShoppingCart,
  Settings, Image, FileText, ChevronDown, ChevronRight,
  Shield, Zap, X, Menu, Code2
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { useApp } from '../../context/AppContext';

interface NavItem {
  label: string;
  icon: React.ElementType;
  path?: string;
  children?: NavItem[];
  roles?: string[];
  badge?: string | number;
}

const navItems: NavItem[] = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
  {
    label: 'Users', icon: Users, path: '/users',
    roles: ['super_admin', 'admin'],
  },
  {
    label: 'Products', icon: Package,
    children: [
      { label: 'All Products', icon: Package, path: '/products' },
      { label: 'Add Product', icon: Package, path: '/products/new' },
      { label: 'Categories', icon: Tag, path: '/categories' },
    ]
  },
  { label: 'Orders', icon: ShoppingCart, path: '/orders' },
  { label: 'Media Library', icon: Image, path: '/media' },
  { label: 'Activity Logs', icon: FileText, path: '/activity', roles: ['super_admin', 'admin'] },
  { label: 'Settings', icon: Settings, path: '/settings', roles: ['super_admin'] },
  { label: 'API Docs', icon: Code2, path: '/api-docs' },
];

interface SidebarItemProps {
  item: NavItem;
  collapsed: boolean;
  depth?: number;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ item, collapsed, depth = 0 }) => {
  const location = useLocation();
  const [open, setOpen] = useState(() =>
    item.children?.some(c => c.path && location.pathname.startsWith(c.path)) ?? false
  );
  const { currentUser } = useApp();

  if (item.roles && currentUser && !item.roles.includes(currentUser.role)) return null;

  if (item.children) {
    const isActive = item.children.some(c => c.path && location.pathname.startsWith(c.path));
    return (
      <div>
        <button
          onClick={() => setOpen(!open)}
          className={cn(
            'w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
            isActive
              ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-300'
              : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-white',
            collapsed && 'justify-center px-2'
          )}
        >
          <item.icon className="w-5 h-5 flex-shrink-0" />
          {!collapsed && (
            <>
              <span className="flex-1 text-left truncate">{item.label}</span>
              {open ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </>
          )}
        </button>
        {!collapsed && open && (
          <div className="mt-1 ml-4 pl-3 border-l border-gray-200 dark:border-gray-700 space-y-1">
            {item.children.map(child => (
              <SidebarItem key={child.label} item={child} collapsed={false} depth={1} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <NavLink
      to={item.path!}
      className={({ isActive }) => cn(
        'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
        isActive
          ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-200 dark:shadow-indigo-900/50'
          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-white',
        collapsed && 'justify-center px-2',
        depth > 0 && 'text-xs py-2'
      )}
      title={collapsed ? item.label : undefined}
    >
      <item.icon className="w-5 h-5 flex-shrink-0" />
      {!collapsed && (
        <span className="flex-1 truncate">{item.label}</span>
      )}
      {!collapsed && item.badge && (
        <span className="bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 text-xs font-semibold px-2 py-0.5 rounded-full">
          {item.badge}
        </span>
      )}
    </NavLink>
  );
};

export const Sidebar: React.FC = () => {
  const { sidebarOpen, setSidebarOpen, sidebarCollapsed, setSidebarCollapsed, currentUser } = useApp();

  return (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        'fixed left-0 top-0 h-screen z-40 flex flex-col transition-all duration-300 ease-in-out',
        'bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700/50',
        sidebarCollapsed ? 'w-[70px]' : 'w-64',
        sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
      )}>
        {/* Logo */}
        <div className={cn(
          'flex items-center h-16 border-b border-gray-200 dark:border-gray-700/50 px-4',
          sidebarCollapsed ? 'justify-center' : 'gap-3'
        )}>
          <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
            <Zap className="w-5 h-5 text-white" />
          </div>
          {!sidebarCollapsed && (
            <div className="flex-1 min-w-0">
              <h1 className="text-base font-bold text-gray-900 dark:text-white truncate">AdminPro</h1>
              <p className="text-[10px] text-gray-400 truncate">Management System</p>
            </div>
          )}
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* User Info */}
        {!sidebarCollapsed && currentUser && (
          <div className="mx-3 mt-4 p-3 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-xl border border-indigo-100 dark:border-indigo-800/30">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                {currentUser.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">{currentUser.name}</p>
                <div className="flex items-center gap-1">
                  <Shield className="w-3 h-3 text-indigo-500" />
                  <p className="text-xs text-indigo-600 dark:text-indigo-400 capitalize">{currentUser.role.replace('_', ' ')}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1 mt-2 scrollbar-thin">
          {navItems.map(item => (
            <SidebarItem key={item.label} item={item} collapsed={sidebarCollapsed} />
          ))}
        </nav>

        {/* Collapse Toggle (Desktop) */}
        <div className="hidden lg:flex items-center justify-end p-3 border-t border-gray-200 dark:border-gray-700/50">
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="p-2 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            title={sidebarCollapsed ? 'Expand' : 'Collapse'}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </aside>
    </>
  );
};
