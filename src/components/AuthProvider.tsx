import { useState, useEffect } from "react";
import type { PropsWithChildren } from "react";
import type { AuthResponse, Session } from "@supabase/supabase-js";
import AuthContext from "../context/AuthContext";
import supabase from "../utils/supabase";

function AuthContextProvider({ children }: PropsWithChildren) {
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      // console.log("getting session", session);
      setSession(session);
    });

    supabase.auth.onAuthStateChange((_, session) => {
      setSession(session);
    });
  }, []);

  const signupNewUser = async (email: string, password: string) => {
    const { data, error }: AuthResponse = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      console.error("Error signing up:", error);
      return { success: false, error };
    }

    return { success: true, data };
  };

  const signIn = async (email: string, password: string) => {
    try {
      const { data, error }: AuthResponse =
        await supabase.auth.signInWithPassword({
          email,
          password,
        });

      if (error) {
        console.error("Error signing in:", error);
        return { success: false, error };
      }

      console.log("sing-in success", data);

      return { success: true, data };
    } catch (error) {
      console.log("An error occurred while signing in:", error);
    }
  };

  const signOut = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Error signing out:", error);
    }

    setSession(null);
  };

  return (
    <AuthContext.Provider value={{ session, signupNewUser, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContextProvider;
