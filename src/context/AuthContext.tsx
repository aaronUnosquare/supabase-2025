import { createContext } from "react";

export interface AuthContextType {
  session: any;
  signupNewUser: (email: string, password: string) => Promise<any>;
  signIn: (email: string, password: string) => Promise<any>;
  signOut: () => Promise<void>;
}

const initialState = {
  session: undefined,
  setSession: () => {},
  signupNewUser: async (email: string, password: string) => {
    // Placeholder function for signing up a new user
    return { success: false, data: null };
  },
  signIn: async (email: string, password: string) => {
    // Placeholder function for signing in
    return { success: false, data: null };
  },
  signOut: () => {
    // Placeholder function for signing out
  },
};

const AuthContext = createContext<AuthContextType>(initialState);

export default AuthContext;
