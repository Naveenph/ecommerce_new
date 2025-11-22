import React, { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

interface User {
  email: string;
  name: string;
  id?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  loginWithOTP: (phone: string) => Promise<void>;
  register: (email: string, password: string, fullName: string, phone?: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  const register = async (email: string, password: string, fullName: string, phone?: string) => {
    try {
      // Store user data in Supabase (if available)
      if (supabase?.from) {
        try {
          const { data: existingUser } = await supabase
            .from("users")
            .select("id")
            .eq("email", email)
            .maybeSingle();

          if (existingUser) {
            throw new Error("Email already registered");
          }

          await supabase
            .from("users")
            .insert([
              {
                email,
                full_name: fullName,
                phone: phone || null,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
              },
            ]);
        } catch (supabaseError: any) {
          console.warn("Could not save to Supabase:", supabaseError.message);
        }
      }

      // Set user locally regardless of Supabase result
      const mockUser = {
        email,
        name: fullName || email.split("@")[0],
      };
      setUser(mockUser);
    } catch (error: any) {
      console.error("Register error:", error.message);
      // Still allow registration to continue locally
      const mockUser = {
        email,
        name: fullName || email.split("@")[0],
      };
      setUser(mockUser);
    }
  };

  const login = async (email: string, password: string) => {
    // Password validation
    if (password.length < 6) {
      throw new Error("Password must be at least 6 characters long");
    }
    if (!/^[A-Z]/.test(password)) {
      throw new Error("Password must start with a capital letter");
    }
    
    // For demo purposes - accept any email/password combination
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    const mockUser = {
      email,
      name: email.split("@")[0],
    };
    setUser(mockUser);
  };

  const loginWithOTP = async (phone: string) => {
    // OTP login - no password validation needed
    await new Promise((resolve) => setTimeout(resolve, 500));
    
    const mockUser = {
      email: `user_${phone}@phone.local`,
      name: `User ${phone}`,
    };
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        loginWithOTP,
        register,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};