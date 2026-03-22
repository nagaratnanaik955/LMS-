'use client';
import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '../../store/authStore';
import { logoutUser } from '../../lib/auth';
import { Button } from '../common/Button';
import { Chatbot } from '../Chat/Chatbot';

export function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();

  const handleLogout = async () => {
    try {
      await logoutUser();
    } finally {
      logout();
      router.push('/auth/login');
    }
  };

  return (
    <div className="min-h-screen flex flex-col pt-16">
      <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-slate-200 z-50 flex items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold text-[#4e46e5]">
            LMS Platform
          </span>
        </Link>

        {isAuthenticated && user ? (
          <div className="flex items-center gap-4">
            <Link href="/profile" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">
              {user.name}
            </Link>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <Link href="/auth/login" className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors">
              Log in
            </Link>
            <Link href="/auth/register" className="bg-[#4e46e5] hover:bg-[#4338ca] text-white px-4 py-2 rounded-md text-sm font-medium transition-colors">
              Sign up
            </Link>
          </div>
        )}
      </header>
      
      <main className="flex-1 flex flex-col h-[calc(100vh-4rem)] relative z-0">
        {children}
      </main>
      
      <Chatbot />
    </div>
  );
}
