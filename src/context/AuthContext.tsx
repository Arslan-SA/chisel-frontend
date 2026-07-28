import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
  name: string;
  email: string;
  projects: Project[];
}

interface Project {
  id: string;
  name: string;
  description: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  loginDemo: () => Promise<void>;
  login: (email: string, password?: string) => Promise<void>;
  signup: (name: string, email: string, password?: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("chisel_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const demoProjects: Project[] = [
    { id: "1", name: "Downtown Office Tower", description: "30-story commercial building" },
    { id: "2", name: "Riverside Housing Complex", description: "150-unit residential development" },
    { id: "3", name: "Highway Bridge Renovation", description: "Structural upgrade of existing bridge" },
  ];

  const handleSetUser = (newUser: User | null) => {
    setUser(newUser);
    if (newUser) {
      localStorage.setItem("chisel_user", JSON.stringify(newUser));
    } else {
      localStorage.removeItem("chisel_user");
    }
  };

  const loginDemo = async () => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800)); // simulate network
    handleSetUser({
      name: "Demo User",
      email: "demo@example.com",
      projects: demoProjects,
    });
    setIsLoading(false);
  };

  const login = async (email: string, _password?: string) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800)); // simulate network
    handleSetUser({
      name: email.split("@")[0] || "User",
      email,
      projects: demoProjects,
    });
    setIsLoading(false);
  };

  const signup = async (name: string, email: string, _password?: string) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800)); // simulate network
    handleSetUser({
      name,
      email,
      projects: [],
    });
    setIsLoading(false);
  };

  const logout = () => {
    handleSetUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, loginDemo, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}