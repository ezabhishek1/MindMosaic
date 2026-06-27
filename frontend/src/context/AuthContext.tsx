// src/context/AuthContext.tsx
// Authentication context provider — manages login state across the app

import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { api } from '../lib/api';

interface User {
  id: string;
  name: string;
  email: string;
  exam_type: string;
  age?: number;
  days_until_exam?: number | null;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: {
    email: string;
    password: string;
    name: string;
    age: number;
    exam_type: string;
    exam_date?: string;
  }) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing token on mount
  useEffect(() => {
    const token = api.getToken();
    if (token) {
      api.getProfile()
        .then((result) => {
          setUser({
            id: result.data.id,
            name: result.data.name,
            email: result.data.email,
            exam_type: result.data.exam_type,
            age: result.data.age,
            days_until_exam: result.data.days_until_exam,
          });
        })
        .catch(() => {
          api.clearToken();
        })
        .finally(() => setIsLoading(false));
    } else {
      setIsLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    const result = await api.login(email, password);
    setUser({
      id: result.data.user_id,
      name: result.data.name,
      email,
      exam_type: result.data.exam_type,
    });
  };

  const register = async (data: {
    email: string;
    password: string;
    name: string;
    age: number;
    exam_type: string;
    exam_date?: string;
  }) => {
    const result = await api.register(data);
    setUser({
      id: result.data.user_id,
      name: result.data.name,
      email: data.email,
      exam_type: data.exam_type,
    });
  };

  const logout = () => {
    api.clearToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      isAuthenticated: !!user,
      login,
      register,
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
