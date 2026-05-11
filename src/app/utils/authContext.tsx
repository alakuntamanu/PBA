import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'analyst' | 'viewer';
  bankName: string;
  joinedDate: Date;
  isFirstLogin: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string, name: string, bankName: string) => Promise<boolean>;
  logout: () => void;
  completeOnboarding: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('fraudDetectionUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 800));

    // Check localStorage for existing users
    const users = JSON.parse(localStorage.getItem('fraudDetectionUsers') || '[]');
    const foundUser = users.find((u: any) => u.email === email && u.password === password);

    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem('fraudDetectionUser', JSON.stringify(userWithoutPassword));
      return true;
    }

    // Demo accounts
    if (email === 'admin@sbi.com' && password === 'admin123') {
      const demoUser: User = {
        id: 'demo-admin',
        email: 'admin@sbi.com',
        name: 'Rajesh Kumar',
        role: 'admin',
        bankName: 'State Bank of India',
        joinedDate: new Date('2024-01-15'),
        isFirstLogin: false
      };
      setUser(demoUser);
      localStorage.setItem('fraudDetectionUser', JSON.stringify(demoUser));
      return true;
    }

    return false;
  };

  const signup = async (email: string, password: string, name: string, bankName: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const users = JSON.parse(localStorage.getItem('fraudDetectionUsers') || '[]');

    // Check if email already exists
    if (users.some((u: any) => u.email === email)) {
      return false;
    }

    const newUser: User & { password: string } = {
      id: `user-${Date.now()}`,
      email,
      name,
      role: 'analyst',
      bankName,
      joinedDate: new Date(),
      isFirstLogin: true,
      password
    };

    users.push(newUser);
    localStorage.setItem('fraudDetectionUsers', JSON.stringify(users));

    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    localStorage.setItem('fraudDetectionUser', JSON.stringify(userWithoutPassword));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('fraudDetectionUser');
  };

  const completeOnboarding = () => {
    if (user) {
      const updatedUser = { ...user, isFirstLogin: false };
      setUser(updatedUser);
      localStorage.setItem('fraudDetectionUser', JSON.stringify(updatedUser));

      // Update in users list
      const users = JSON.parse(localStorage.getItem('fraudDetectionUsers') || '[]');
      const updatedUsers = users.map((u: any) =>
        u.id === user.id ? { ...u, isFirstLogin: false } : u
      );
      localStorage.setItem('fraudDetectionUsers', JSON.stringify(updatedUsers));
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, completeOnboarding }}>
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
