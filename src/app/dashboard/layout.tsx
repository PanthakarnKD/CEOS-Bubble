"use client";

import { Sidebar } from '@/components/layout/sidebar';
import { Header } from '@/components/layout/header';
import { useAuth } from '@/lib/auth-context';
import { SidebarProvider, useSidebar } from '@/lib/sidebar-context';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';

function DashboardContent({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [isClient, setIsClient] = useState(false);
  const { isMobileOpen, closeMobile } = useSidebar();

  useEffect(() => {
    setIsClient(true);
    if (!user) {
      router.push('/');
    }
  }, [user, router]);

  // Don't render anything until we check auth to prevent flicker
  if (!isClient) return null;
  if (!user) return null;

  // Role Guard Logic
  const role = user.role || "staff";
  
  // Define strict access for roles
  const staffAllowedRoutes = ["/dashboard/pos", "/dashboard/order-history"];
  const managerForbiddenRoutes = ["/dashboard/sales", "/dashboard/customers", "/dashboard/profit-loss", "/dashboard/finance"];

  if (role === "staff") {
    // Exact match or sub-routes
    const isAllowed = staffAllowedRoutes.some(route => pathname === route || pathname?.startsWith(`${route}/`));
    if (!isAllowed) {
      return (
        <div className="flex h-screen w-full flex-col items-center justify-center bg-muted/20">
          <div className="bg-card p-8 rounded-2xl shadow-sm text-center max-w-sm mx-auto border border-border">
            <h2 className="text-2xl font-bold text-destructive mb-2">Access Denied</h2>
            <p className="text-muted-foreground mb-6 text-sm">บัญชีผู้ใช้ของคุณไม่มีสิทธิ์เข้าถึงหน้านี้ (Restricted Area)</p>
            <button 
              onClick={() => router.push("/dashboard/pos")}
              className="bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors w-full"
            >
              กลับไปหน้า POS
            </button>
          </div>
        </div>
      );
    }
  }

  if (role === "manager") {
    const isForbidden = managerForbiddenRoutes.some(route => pathname === route || pathname?.startsWith(`${route}/`));
    if (isForbidden) {
      return (
        <div className="flex h-screen w-full flex-col items-center justify-center bg-muted/20">
          <div className="bg-card p-8 rounded-2xl shadow-sm text-center max-w-sm mx-auto border border-border">
            <h2 className="text-2xl font-bold text-destructive mb-2">Access Denied</h2>
            <p className="text-muted-foreground mb-6 text-sm">ข้อมูลนี้สงวนไว้สำหรับ CEO เท่านั้น</p>
            <button 
              onClick={() => router.push("/dashboard")}
              className="bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-primary/90 transition-colors w-full"
            >
              กลับไปหน้าภาพรวม
            </button>
          </div>
        </div>
      );
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-muted/20 relative">
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden backdrop-blur-sm" 
          onClick={closeMobile}
        />
      )}
      
      <Sidebar />
      <div className="flex-1 flex flex-col h-full overflow-hidden w-full">
        <Header />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 w-full">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <DashboardContent>{children}</DashboardContent>
    </SidebarProvider>
  );
}
