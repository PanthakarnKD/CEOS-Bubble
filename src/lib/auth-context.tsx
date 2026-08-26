"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";
import { auth, db } from "./firebase";
import { onAuthStateChanged, signOut, signInWithEmailAndPassword, signInAnonymously } from "firebase/auth";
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
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      // Always prioritize demo user if it exists in local storage
      const storedDemoUser = localStorage.getItem("ceos_demo_user");
      if (storedDemoUser) {
        try {
          setUser(JSON.parse(storedDemoUser));
          setLoading(false);
          return; // Ignore Firebase user data if in demo mode
        } catch (e) {
          localStorage.removeItem("ceos_demo_user");
        }
      }

      if (firebaseUser && !firebaseUser.isAnonymous) {
        try {
          const docRef = doc(db, "users", firebaseUser.uid);
          const docSnap = await getDoc(docRef);
          
          if (docSnap.exists()) {
            const data = docSnap.data();
            const isAdminEmail = firebaseUser.email === "puntagankundee@gmail.com";
            setUser({
              id: firebaseUser.uid,
              name: data.name || (isAdminEmail ? "Panthakarn (CEO)" : "Unknown"),
              role: isAdminEmail ? "ceo" : (data.role as Role),
              email: firebaseUser.email || undefined,
              isDemo: false
            });
          } else {
            const isAdminEmail = firebaseUser.email === "puntagankundee@gmail.com";
            setUser({
              id: firebaseUser.uid,
              name: firebaseUser.email || "Unknown",
              role: isAdminEmail ? "ceo" : "staff",
              email: firebaseUser.email || undefined,
              isDemo: false
            });
          }
        } catch (error) {
          console.error("Error fetching user role", error);
          setUser(null);
        }
      } else if (!storedDemoUser) {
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
        const r = email === "puntagankundee@gmail.com" ? "ceo" : docSnap.data().role;
        if (r === "staff") router.push("/dashboard/pos");
        else router.push("/dashboard");
      } else {
        if (email === "puntagankundee@gmail.com") {
          router.push("/dashboard");
        } else {
          router.push("/dashboard/pos");
        }
      }
    } catch (error) {
      console.error("Login failed", error);
      throw error;
    }
  };

  const demoLogin = async (role: Role) => {
    try {
      if (!auth.currentUser) {
        await signInAnonymously(auth);
      }
      
      let mockUser: User;
      if (role === "ceo") {
        mockUser = { id: auth.currentUser?.uid || "DEMO-CEO", name: "Somchai (Demo CEO)", role: "ceo", isDemo: true };
      } else if (role === "manager") {
        mockUser = { id: auth.currentUser?.uid || "DEMO-MGR", name: "ดาว (Demo Manager)", role: "manager", isDemo: true };
      } else {
        mockUser = { id: auth.currentUser?.uid || "DEMO-EMP", name: "เบนซ์ (Demo Staff)", role: "staff", isDemo: true };
      }

      setUser(mockUser);
      localStorage.setItem("ceos_demo_user", JSON.stringify(mockUser));
      
      if (role === "staff") {
        router.push("/dashboard/pos");
      } else {
        router.push("/dashboard"); 
      }
    } catch (error) {
      console.error("Demo login failed", error);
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
