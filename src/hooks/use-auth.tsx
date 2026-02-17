
"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { User, UserRole } from '@/lib/types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  changePassword: (newPassword: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Simulated users for demonstration
const MOCK_USERS: Record<string, User> = {
  'admin@projectlink.com': {
    id: 'u1',
    email: 'admin@projectlink.com',
    firstName: 'Super',
    lastName: 'Admin',
    role: 'SUPER_ADMIN',
    mustChangePasswordOnFirstLogin: false,
    avatarUrl: 'https://picsum.photos/seed/admin/100/100',
  },
  'p_admin@projectlink.com': {
    id: 'u2',
    email: 'p_admin@projectlink.com',
    firstName: 'Project',
    lastName: 'Admin',
    role: 'PROJECT_ADMIN',
    mustChangePasswordOnFirstLogin: true,
  },
  'user@projectlink.com': {
    id: 'u3',
    email: 'user@projectlink.com',
    firstName: 'Project',
    lastName: 'User',
    role: 'PROJECT_USER',
    mustChangePasswordOnFirstLogin: false,
  },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const stored = localStorage.getItem('projectlink_auth');
    if (stored) {
      setUser(JSON.parse(stored));
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (!isLoading) {
      if (!user && pathname !== '/login') {
        router.push('/login');
      } else if (user?.mustChangePasswordOnFirstLogin && pathname !== '/change-password') {
        router.push('/change-password');
      }
    }
  }, [user, isLoading, pathname, router]);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const mockUser = MOCK_USERS[email];
    if (mockUser && password === 'password123') {
      setUser(mockUser);
      localStorage.setItem('projectlink_auth', JSON.stringify(mockUser));
      if (mockUser.mustChangePasswordOnFirstLogin) {
        router.push('/change-password');
      } else {
        router.push('/dashboard');
      }
    } else {
      setIsLoading(false);
      throw new Error('Invalid credentials');
    }
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('projectlink_auth');
    router.push('/login');
  };

  const changePassword = async (newPassword: string) => {
    if (!user) return;
    await new Promise(resolve => setTimeout(resolve, 800));
    const updatedUser = { ...user, mustChangePasswordOnFirstLogin: false };
    setUser(updatedUser);
    localStorage.setItem('projectlink_auth', JSON.stringify(updatedUser));
    router.push('/dashboard');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading, changePassword }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
