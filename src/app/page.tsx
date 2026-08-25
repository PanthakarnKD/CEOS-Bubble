"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth-context";
import { Coffee, User, Lock, LogIn } from "lucide-react";

export default function LoginPage() {
  const { login, demoLogin } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (username && password) {
      setError("");
      setLoading(true);
      try {
        let email = username;
        if (!email.includes("@")) email = `${username}@ceos.com`;
        await login(email, password);
      } catch (err: any) {
        setError("ชื่อผู้ใช้งานหรือรหัสผ่านไม่ถูกต้อง");
        setLoading(false);
      }
    }
  };

  const demoLoginHandler = async (role: "staff" | "manager" | "ceo") => {
    setError("");
    setLoading(true);
    try {
      demoLogin(role);
    } catch (err: any) {
      setError(`ไม่สามารถเข้าสู่ระบบ Demo ได้`);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-muted/30 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-card border border-border rounded-3xl shadow-xl overflow-hidden"
      >
        <div className="bg-primary p-8 text-center text-primary-foreground relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10" />
          <Coffee className="w-12 h-12 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2">CEOS App</h1>
          <p className="text-primary-foreground/80">ระบบจัดการร้านค้าอัจฉริยะ</p>
        </div>

        <div className="p-8">
          <form onSubmit={handleLogin} className="space-y-5 mb-8">
            {error && <div className="text-red-500 text-sm text-center bg-red-100 dark:bg-red-900/30 p-2 rounded-lg">{error}</div>}
            
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">ชื่อผู้ใช้งาน (เช่น ceo)</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-muted border border-border rounded-xl pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  placeholder="ceo"
                  disabled={loading}
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">รหัสผ่าน</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-muted border border-border rounded-xl pl-10 pr-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  placeholder="••••••••"
                  disabled={loading}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-primary-foreground font-semibold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors shadow-md disabled:opacity-50"
            >
              <LogIn className="w-4 h-4" /> {loading ? "กำลังเข้าสู่ระบบ..." : "เข้าสู่ระบบ"}
            </button>
          </form>

          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-card text-muted-foreground">หรือเข้าใช้งานด้วยโหมด Demo</span>
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={() => demoLoginHandler("staff")}
              disabled={loading}
              className="w-full border border-border bg-muted/30 hover:bg-muted text-foreground font-medium py-3 rounded-xl transition-colors flex justify-between items-center px-4 disabled:opacity-50"
            >
              <span>Demo พนักงาน (Staff)</span>
              <span className="text-xs text-muted-foreground">สิทธิ์ขายของ</span>
            </button>
            <button
              onClick={() => demoLoginHandler("manager")}
              disabled={loading}
              className="w-full border border-border bg-muted/30 hover:bg-muted text-foreground font-medium py-3 rounded-xl transition-colors flex justify-between items-center px-4 disabled:opacity-50"
            >
              <span>Demo ผู้จัดการ (Manager)</span>
              <span className="text-xs text-muted-foreground">สิทธิ์จัดการร้าน</span>
            </button>
            <button
              onClick={() => demoLoginHandler("ceo")}
              disabled={loading}
              className="w-full border border-primary/20 bg-primary/5 hover:bg-primary/10 text-primary font-medium py-3 rounded-xl transition-colors flex justify-between items-center px-4 disabled:opacity-50"
            >
              <span>Demo CEO</span>
              <span className="text-xs">สิทธิ์เต็มรูปแบบ</span>
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
