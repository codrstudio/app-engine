import { createContext, useContext, type ReactNode } from "react";

interface AuthContext {
  isAuthenticated: boolean;
}

const AuthCtx = createContext<AuthContext>({ isAuthenticated: false });

export function useAuth(): AuthContext {
  return useContext(AuthCtx);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  // TODO: implement authentication
  return (
    <AuthCtx.Provider value={{ isAuthenticated: true }}>
      {children}
    </AuthCtx.Provider>
  );
}
