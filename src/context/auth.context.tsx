"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

interface User {
  id: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthContextProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();
  const pathname = usePathname();

  // Basic check for token
  useEffect(() => {
    const token = localStorage.getItem("USER_TOKEN");
    if (token) {
      // Decode or validate token here, for now mock user
      setUser({ id: "1", name: "Admin" });
    } else {
      // If not authenticated and not on login page, redirect
      if (pathname !== "/login") {
        router.push("/login");
      }
    }
  }, [pathname, router]);

  const login = (token: string, user: User) => {
    localStorage.setItem("USER_TOKEN", token);
    setUser(user);
    router.push("/");
  };

  const logout = () => {
    localStorage.removeItem("USER_TOKEN");
    setUser(null);
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthContextProvider");
  }
  return context;
}
