"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { createClient } from "@/app/lib/supabase/client";

interface UserData {
  id: string;
  email: string;
  role: "buyer" | "seller";
  name?: string;
}

interface AuthContextType {
  user: UserData | null;
  loading: boolean;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  logout: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const supabase = createClient();
  const [user, setUser] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);

  const loadUser = async () => {
    setLoading(true);

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        setUser(null);
        setLoading(false);
        return;
      }

      const authUser = session.user;

      const { data: extra } = await supabase
        .from("users_extra")
        .select("*")
        .eq("user_id", authUser.id)
        .single();

      const role =
        (extra?.role as "buyer" | "seller") ??
        (authUser.user_metadata?.role as "buyer" | "seller") ??
        "buyer";


      const userData: UserData = {
        id: authUser.id,
        email: authUser.email!,
        role,
        name: extra?.name,
      };

      setUser(userData);
      setLoading(false);
    } catch (error) {
      console.error("Error loading user:", error);
      setUser(null);
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUser();

    const { data: listener } = supabase.auth.onAuthStateChange(() => {
      loadUser();
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const logout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
