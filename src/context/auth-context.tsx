import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useEffect, useContext, useState } from "react";

interface AuthContextType {
  isLoggedIn: boolean;
  username: string | null;
  isReady: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const AUTH_STORAGE_KEY = "shalevikas_auth_session";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const hydrateAuth = async () => {
      try {
        const storedUsername = await AsyncStorage.getItem(AUTH_STORAGE_KEY);
        if (storedUsername) {
          setIsLoggedIn(true);
          setUsername(storedUsername);
        }
      } finally {
        setIsReady(true);
      }
    };

    void hydrateAuth();
  }, []);

  const login = (username: string, password: string): boolean => {
    // Validate 10-digit format for both username and password
    const tenDigitRegex = /^\d{10}$/;
    if (tenDigitRegex.test(username) && tenDigitRegex.test(password)) {
      setIsLoggedIn(true);
      setUsername(username);
      void AsyncStorage.setItem(AUTH_STORAGE_KEY, username);
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUsername(null);
    void AsyncStorage.removeItem(AUTH_STORAGE_KEY);
  };

  return (
    <AuthContext.Provider
      value={{ isLoggedIn, username, isReady, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
