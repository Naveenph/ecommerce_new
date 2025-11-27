import React, { createContext, useContext, useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";

interface User {
  email: string;
  name: string;
  id?: string;
  role: 'customer' | 'seller';
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: 'customer' | 'seller') => Promise<void>;
  loginWithOTP: (phone: string, role: 'customer' | 'seller') => Promise<void>;
  loginWithGoogle: (role: 'customer' | 'seller') => Promise<void>;
  register: (email: string, password: string, fullName: string, phone?: string, role?: 'customer' | 'seller') => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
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

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        // Check if we already have the user data to avoid unnecessary fetches
        const savedUser = localStorage.getItem("user");
        if (savedUser) {
          const parsed = JSON.parse(savedUser);
          if (parsed.id === session.user.id) return;
        }

        // Handle Google Sign-In redirect or session restore
        const storedRole = localStorage.getItem('auth_role') as 'customer' | 'seller';
        let role = storedRole;
        let profile = null;

        if (role) {
          const table = role === 'seller' ? 'sellers' : 'customers';
          const { data } = await supabase.from(table).select('*').eq('id', session.user.id).single();
          profile = data;
        }

        if (!profile) {
          // Try finding in customers
          const { data: customer } = await supabase.from('customers').select('*').eq('id', session.user.id).single();
          if (customer) {
            profile = customer;
            role = 'customer';
          } else {
            // Try sellers
            const { data: seller } = await supabase.from('sellers').select('*').eq('id', session.user.id).single();
            if (seller) {
              profile = seller;
              role = 'seller';
            }
          }
        }

        // If still no profile, this is a new user from Google
        if (!profile) {
          const newRole = role || 'customer'; // Default to customer if role lost
          const fullName = session.user.user_metadata.full_name || session.user.email?.split('@')[0] || 'User';

          const newProfile = {
            id: session.user.id,
            created_at: new Date().toISOString(),
            // Handle different schema for sellers vs customers
            ...(newRole === 'seller'
              ? { store_name: fullName, store_description: 'New Store' }
              : { full_name: fullName, phone: '' }
            )
          };

          const table = newRole === 'seller' ? 'sellers' : 'customers';
          const { error: insertError } = await supabase.from(table).insert(newProfile);

          if (!insertError) {
            profile = newProfile;
            role = newRole;
          } else {
            console.error("Error creating profile:", insertError);
          }
        }

        if (profile && role) {
          const newUser: User = {
            id: session.user.id,
            email: session.user.email!,
            name: role === 'seller' ? profile.store_name : profile.full_name,
            role: role
          };
          setUser(newUser);
          localStorage.setItem('user', JSON.stringify(newUser));
        }
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
        localStorage.removeItem('user');
        localStorage.removeItem('auth_role');
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const register = async (email: string, password: string, fullName: string, phone?: string, role: 'customer' | 'seller' = 'customer') => {
    try {
      if (password.length < 6) {
        throw new Error("Password must be at least 6 characters long");
      }

      // 1. Sign up with Supabase Auth
      // The database trigger 'on_auth_user_created' will handle creating the profile in 'sellers' or 'customers' table
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: fullName,
            role: role,
            phone: phone, // Pass phone to metadata so trigger can use it if needed (optional)
          },
        },
      });

      if (authError) {
        throw authError;
      }

      if (!authData.user) throw new Error("Registration failed - no user returned");

      // 2. Update local state
      // We assume the trigger works. If email confirmation is required, user can't login yet anyway.
      const newUser: User = {
        id: authData.user.id,
        email: email.trim(),
        name: fullName,
        role: role
      };

      // Only set user as logged in if we have a session (meaning email confirmation is OFF or not required)
      if (authData.session) {
        setUser(newUser);
        localStorage.setItem('user', JSON.stringify(newUser));
      } else {
        // If no session, it likely means email confirmation is required.
        // We don't set the user state, so they stay on the login/register page (or we show a message).
        // For this app's flow, we might want to alert them.
        alert("Registration successful! Please check your email to confirm your account.");
      }

    } catch (error: any) {
      console.error("Register error:", error.message);
      throw error;
    }
  };

  const login = async (email: string, password: string, role: 'customer' | 'seller') => {
    try {
      // 1. Login with Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) throw authError;
      if (!authData.user) throw new Error("Login failed");

      // 2. Verify user exists in the correct table
      const table = role === 'seller' ? 'sellers' : 'customers';
      const { data: profile, error: profileError } = await supabase
        .from(table)
        .select('*')
        .eq('id', authData.user.id)
        .single();

      if (profileError || !profile) {
        // If not found in the specific table, sign out and throw error
        await supabase.auth.signOut();
        throw new Error(`Account not found in ${role} records. Please register as a ${role}.`);
      }

      // 3. Set user state
      const loggedInUser: User = {
        id: authData.user.id,
        email: authData.user.email!,
        name: role === 'seller' ? profile.store_name : profile.full_name,
        role: role
      };

      setUser(loggedInUser);
      localStorage.setItem('user', JSON.stringify(loggedInUser));

    } catch (error: any) {
      console.error("Login error:", error.message);
      throw error;
    }
  };

  const loginWithOTP = async (phone: string, role: 'customer' | 'seller') => {
    // OTP login - no password validation needed
    await new Promise((resolve) => setTimeout(resolve, 500));

    const mockUser: User = {
      email: `user_${phone}@phone.local`,
      name: `User ${phone}`,
      role: role
    };
    setUser(mockUser);
  };

  const loginWithGoogle = async (role: 'customer' | 'seller') => {
    try {
      localStorage.setItem('auth_role', role);
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
          redirectTo: window.location.origin,
        },
      });

      if (error) throw error;
    } catch (error: any) {
      console.error("Google login error:", error.message);
      throw error;
    }
  };

  const resetPassword = async (email: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    // In a real app, this would call supabase.auth.resetPasswordForEmail(email)
    console.log(`Password reset email sent to ${email}`);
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
        loginWithGoogle,
        register,
        resetPassword,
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