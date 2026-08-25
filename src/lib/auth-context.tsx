"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { auth, db } from "./firebase";
import { onAuthStateChanged, signOut, signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";

export type Role = "staff" | "manager" | "ceo";

export interface User {
  id: string;
  name: string;
  role: Role;
  email?: string;
  isDemo?: boolean;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<void>;
  demoLogin: (role: Role) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Check for demo user first
    const storedDemoUser = localStorage.getItem("ceos_demo_user");
    if (storedDemoUser) {
      try {
        setUser(JSON.parse(storedDemoUser));
        setLoading(false);
        return; // Don't subscribe to Firebase auth if in demo mode
      } catch (e) {
        localStorage.removeItem("ceos_demo_user");
      }
    }

    // Normal Firebase Auth
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const docRef = doc(db, "users", firebaseUser.uid);
          const docSnap = await getDoc(docRef);
          
          if (docSnap.exists()) {
            const data = docSnap.data();
            setUser({
              id: firebaseUser.uid,
              name: data.name || "Unknown",
              role: data.role as Role,
              email: firebaseUser.email || undefined,
              isDemo: false
            });
          } else {
            setUser({
              id: firebaseUser.uid,
              name: firebaseUser.email || "Unknown",
              role: "staff",
              email: firebaseUser.email || undefined,
              isDemo: false
            });
          }
        } catch (error) {
          console.error("Error fetching user role", error);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, pass: string) => {
    try {
      localStorage.removeItem("ceos_demo_user"); // clear demo just in case
      const cred = await signInWithEmailAndPassword(auth, email, pass);
      const docRef = doc(db, "users", cred.user.uid);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const r = docSnap.data().role;
        if (r === "staff") router.push("/dashboard/pos");
        else router.push("/dashboard");
      } else {
        router.push("/dashboard");
      }
    } catch (error) {
      console.error("Login failed", error);
      throw error;
    }
  };

  const demoLogin = (role: Role) => {
    let mockUser: User;
    if (role === "ceo") {
      mockUser = { id: "DEMO-CEO", name: "Somchai (Demo CEO)", role: "ceo", isDemo: true };
    } else if (role === "manager") {
      mockUser = { id: "DEMO-MGR", name: "ดาว (Demo Manager)", role: "manager", isDemo: true };
    } else {
      mockUser = { id: "DEMO-EMP", name: "เบนซ์ (Demo Staff)", role: "staff", isDemo: true };
    }

    setUser(mockUser);
    localStorage.setItem("ceos_demo_user", JSON.stringify(mockUser));
    
    if (role === "staff") {
      router.push("/dashboard/pos");
    } else {
      router.push("/dashboard"); 
    }
  };

  const logout = async () => {
    localStorage.removeItem("ceos_demo_user");
    setUser(null);
    try {
      await signOut(auth);
    } catch (e) {
      // ignore
    }
    router.push("/");
  };

  return (
    <AuthContext.Provider value={{ user, login, demoLogin, logout, loading }}>
      {!loading && children}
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
