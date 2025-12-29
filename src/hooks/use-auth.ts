'use client';

import { UserProfile } from '@/lib/types';
import {
  useContext,
  createContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react';

type AuthContextType = {
  user: UserProfile | null;
  loading: boolean;
  signIn: (email: string) => Promise<void>;
  signUp: (name: string, email: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate checking for a user session in localStorage
    try {
      const storedUser = localStorage.getItem('career-compass-user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Failed to parse user from localStorage', error);
      localStorage.removeItem('career-compass-user');
    } finally {
      setLoading(false);
    }
  }, []);

  const signIn = async (email: string) => {
    setLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    const mockUser: UserProfile = {
      uid: 'mock-uid-' + Math.random(),
      email: email,
      displayName: email.split('@')[0],
    };
    setUser(mockUser);
    localStorage.setItem('career-compass-user', JSON.stringify(mockUser));
    setLoading(false);
  };

  const signUp = async (name: string, email: string) => {
    setLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    const mockUser: UserProfile = {
      uid: 'mock-uid-' + Math.random(),
      email: email,
      displayName: name,
    };
    setUser(mockUser);
    localStorage.setItem('career-compass-user', JSON.stringify(mockUser));
    setLoading(false);
  };

  const signOut = async () => {
    setLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500));
    setUser(null);
    localStorage.removeItem('career-compass-user');
    setLoading(false);
  };

  const value = { user, loading, signIn, signUp, signOut };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
