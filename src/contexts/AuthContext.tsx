import { createContext, useContext, useState, ReactNode } from "react";
import { UserRole } from "@/types/patient";
import { mockUsers } from "@/data/mockData";

interface AuthContextType {
  user: { username: string; role: UserRole } | null;
  login: (username: string, password: string, role: UserRole) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<{ username: string; role: UserRole } | null>(null);

  const login = (username: string, password: string, role: UserRole): boolean => {
    const foundUser = mockUsers.find(
      (u) => u.username === username && u.password === password && u.role === role
    );

    if (foundUser) {
      setUser({ username: foundUser.username, role: foundUser.role });
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
