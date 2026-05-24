import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { User, ThemeMode, Toast } from '../types';
import { mockUsers } from '../data/mockData';

interface AppContextType {
  // Auth
  currentUser: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (data: Partial<User> & { password: string }) => Promise<boolean>;

  // Theme
  theme: ThemeMode;
  toggleTheme: () => void;

  // Toasts
  toasts: Toast[];
  addToast: (type: Toast['type'], message: string) => void;
  removeToast: (id: string) => void;

  // Sidebar
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem('adminpro_theme') as ThemeMode;
    if (savedTheme) setTheme(savedTheme);
    const savedUser = localStorage.getItem('adminpro_user');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setCurrentUser(user);
      setIsAuthenticated(true);
    }
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('adminpro_theme', theme);
  }, [theme]);

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    await new Promise(r => setTimeout(r, 800));
    const user = mockUsers.find(u => u.email === email);
    if (user && password === 'password') {
      setCurrentUser(user);
      setIsAuthenticated(true);
      localStorage.setItem('adminpro_user', JSON.stringify(user));
      return true;
    }
    if (email === 'admin@adminpro.io' && password === 'password') {
      const adminUser = mockUsers[0];
      setCurrentUser(adminUser);
      setIsAuthenticated(true);
      localStorage.setItem('adminpro_user', JSON.stringify(adminUser));
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('adminpro_user');
  }, []);

  const register = useCallback(async (_data: Partial<User> & { password: string }): Promise<boolean> => {
    await new Promise(r => setTimeout(r, 800));
    return true;
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  }, []);

  const addToast = useCallback((type: Toast['type'], message: string) => {
    const id = Math.random().toString(36).slice(2);
    setToasts(prev => [...prev, { id, type, message }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return (
    <AppContext.Provider value={{
      currentUser, isAuthenticated, login, logout, register,
      theme, toggleTheme,
      toasts, addToast, removeToast,
      sidebarOpen, setSidebarOpen,
      sidebarCollapsed, setSidebarCollapsed,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
