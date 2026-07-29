"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { UserProfile, signUpWithSupabase, loginWithSupabase } from "@/lib/supabaseClient";

export interface AuthResponse {
  success: boolean;
  error?: string;
}

interface AuthContextType {
  isLoggedIn: boolean;
  profile: UserProfile | null;
  isLoading: boolean;
  login: (identifier: string, password?: string) => Promise<AuthResponse>;
  signup: (data: { name: string; email: string; phone: string; password?: string; location: string }) => Promise<AuthResponse>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const SESSION_KEY = "easy_service_auth_profile";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const savedSession = localStorage.getItem(SESSION_KEY);
      if (savedSession) {
        setProfile(JSON.parse(savedSession));
      }
    } catch (e) {
      console.error("Failed to parse auth session", e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async (identifier: string, password?: string): Promise<AuthResponse> => {
    const res = await loginWithSupabase(identifier, password);
    if (res.success && res.profile) {
      setProfile(res.profile);
      if (typeof window !== "undefined") {
        localStorage.setItem(SESSION_KEY, JSON.stringify(res.profile));
      }
      return { success: true };
    }
    return { success: false, error: res.error || "Login failed" };
  };

  const signup = async (data: { name: string; email: string; phone: string; password?: string; location: string }): Promise<AuthResponse> => {
    const res = await signUpWithSupabase(data);
    if (res.success && res.profile) {
      setProfile(res.profile);
      if (typeof window !== "undefined") {
        localStorage.setItem(SESSION_KEY, JSON.stringify(res.profile));
      }
      return { success: true };
    }
    return { success: false, error: res.error || "Signup failed" };
  };

  const logout = () => {
    setProfile(null);
    if (typeof window !== "undefined") {
      localStorage.removeItem(SESSION_KEY);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn: !!profile,
        profile,
        isLoading,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    return {
      isLoggedIn: false,
      profile: null,
      isLoading: false,
      login: async (): Promise<AuthResponse> => ({ success: false, error: "Auth provider missing" }),
      signup: async (): Promise<AuthResponse> => ({ success: false, error: "Auth provider missing" }),
      logout: () => {},
    };
  }
  return context;
}
