'use client';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthStore } from '../../store/authStore';
import { getMe } from '../../lib/auth';
import { Spinner } from '../common/Spinner';

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isAuthenticated, login, logout } = useAuthStore();
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    async function initAuth() {
      // If we have a token in localStorage but Zustand hasn't hydrated it yet, or to verify
      const storedToken = localStorage.getItem('accessToken');
      if (!storedToken) {
        logout();
        setIsInitializing(false);
        return;
      }

      try {
        const user = await getMe(); // Will trigger refresh if needed via apiClient interceptor
        login(user, localStorage.getItem('accessToken') || storedToken);
      } catch (e) {
        logout();
      } finally {
        setIsInitializing(false);
      }
    }

    initAuth();
  }, [login, logout]);

  useEffect(() => {
    if (!isInitializing) {
      const isAuthPage = pathname?.startsWith('/auth');
      const isHomePage = pathname === '/';
      if (!isAuthenticated && !isAuthPage && !isHomePage) {
        router.replace('/auth/login');
      } else if (isAuthenticated && isAuthPage) {
        router.replace('/');
      }
    }
  }, [isInitializing, isAuthenticated, pathname, router]);

  if (isInitializing) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner className="h-10 w-10" />
      </div>
    );
  }

  // If unauthenticated and not on auth page, don't render children while redirecting
  const isHomePage = pathname === '/';
  if (!isAuthenticated && !pathname?.startsWith('/auth') && !isHomePage) {
    return null;
  }

  return <>{children}</>;
}
