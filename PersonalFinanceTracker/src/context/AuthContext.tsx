import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { userService } from '../services/api';
import { storageService } from '../storage/asyncStorage';
import { User } from '../types';

interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshSession = useCallback(async () => {
    const stored = await storageService.getUser();
    setUser(stored);
  }, []);

  useEffect(() => {
    const init = async () => {
      try {
        await refreshSession();
      } finally {
        setIsLoading(false);
      }
    };
    init();
  }, [refreshSession]);

  const login = useCallback(async (email: string, password: string) => {
    const users = await userService.getByUsername(email.trim().toLowerCase());
    const matched = users.find(
      (u) => u.username?.toLowerCase() === email.trim().toLowerCase()
    );

    if (!matched) {
      throw new Error('Invalid email or password');
    }

    if (matched.password !== password) {
      throw new Error('Invalid email or password');
    }

    await storageService.saveUser(matched);
    setUser(matched);
  }, []);

  const logout = useCallback(async () => {
    await storageService.removeUser();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isLoading,
      isAuthenticated: !!user,
      login,
      logout,
      refreshSession,
    }),
    [user, isLoading, login, logout, refreshSession]
  );

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextValue => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
