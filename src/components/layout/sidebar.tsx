"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import {
  Home,
  LineChart,
  Box,
  Users,
  Settings,
  CircleDollarSign,
  Receipt,
  ClipboardList,
  UserCheck,
  ChevronDown,
  TrendingUp,
  Store,
  Sparkles,
  Coins,
  Coffee,
  ShoppingBag,
  LogOut,
  User
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface SubMenuItem {
  name: string;
  href: string;
  icon: React.ElementType;
  badge?: string;
  allowedRoles: string[];
}

interface MenuGroup {
  id: string;
  title: string;
  icon: React.ElementType;
  allowedRoles: string[];
  items: SubMenuItem[];
}

export const allMenuGroups: MenuGroup[] = [
  {
    id: "sales",
    title: "ยอดขาย & ลูกค้า",
    icon: TrendingUp,
    allowedRoles: ["staff", "manager", "ceo"],
    items: [
      { name: "หน้ารับออเดอร์ (POS)", href: "/dashboard/pos", icon: ShoppingBag, allowedRoles: ["staff", "manager", "ceo"] },
      { name: "ประวัติการขาย & สลิป", href: "/dashboard/order-history", icon: ClipboardList, allowedRoles: ["staff", "manager", "ceo"] },
      { name: "วิเคราะห์ยอดขาย", href: "/dashboard/sales", icon: LineChart, allowedRoles: ["ceo"] },
      { name: "ข้อมูลเชิงลึกลูกค้า", href: "/dashboard/customers", icon: Users, allowedRoles: ["ceo"] },
    ],
  },
  {
    id: "finance",
    title: "การเงิน & บัญชี",
    icon: Coins,
    allowedRoles: ["ceo"],
    items: [
      { name: "กำไร-ขาดทุน (P&L)", href: "/dashboard/profit-loss", icon: CircleDollarSign, allowedRoles: ["ceo"] },
      { name: "จัดการรายจ่าย & ภาษี", href: "/dashboard/finance", icon: Receipt, allowedRoles: ["ceo"] },
    ],
  },
  {
    id: "operations",
    title: "บริหารจัดการร้าน",
    icon: Store,
    allowedRoles: ["manager", "ceo"],
    items: [
      { name: "จัดการเมนูสินค้า", href: "/dashboard/menu", icon: Coffee, allowedRoles: ["manager", "ceo"] },
      { name: "สต๊อกวัตถุดิบ", href: "/dashboard/inventory", icon: Box, allowedRoles: ["manager", "ceo"] },
      { name: "พนักงาน & ตารางกะ", href: "/dashboard/staff", icon: UserCheck, allowedRoles: ["manager", "ceo"] },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  
  // Keep track of which groups are expanded (default: all expanded or matching current route)
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    sales: true,
    finance: true,
    operations: true,
  });

  // Filter groups and items based on user role
  const role = user?.role || "staff";
  
  const menuGroups = React.useMemo(() => {
    return allMenuGroups
      .filter(group => group.allowedRoles.includes(role))
      .map(group => ({
        ...group,
        items: group.items.filter(item => item.allowedRoles.includes(role))
      }));
  }, [role]);

  // Auto expand the group containing the active page
  useEffect(() => {
    menuGroups.forEach((group) => {
      if (group.items.some((item) => item.href === pathname)) {
        setOpenGroups((prev) => {
          if (prev[group.id]) return prev; // Important: prevent infinite re-renders
          return { ...prev, [group.id]: true };
        });
      }
    });
  }, [pathname, menuGroups]);

  const toggleGroup = (groupId: string) => {
    setOpenGroups((prev) => ({
      ...prev,
      [groupId]: !prev[groupId],
    }));
  };

  return (
    <aside className="w-64 border-r border-border bg-card text-card-foreground flex flex-col h-full shrink-0 select-none">
      {/* Brand Logo Header */}
      <div className="p-5 pb-4 border-b border-border/40">
        <Link href="/dashboard" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-[var(--color-pastel-orange)] to-[var(--color-pastel-red)] text-white flex items-center justify-center text-lg shadow-sm font-bold">
            🧋
          </div>
          <div>
            <h2 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-pastel-orange)] to-[var(--color-pastel-red)] leading-none">
              CEOS AI
            </h2>
            <span className="text-[10px] text-muted-foreground font-semibold tracking-wider uppercase">
              Bubble Tea Hub
            </span>
          </div>
        </Link>
      </div>

      {/* Navigation Scroll Area */}
      <nav className="flex-1 px-3 py-3 space-y-1.5 overflow-y-auto scrollbar-none">
        
        {/* CEO only sees overview? Or everyone? Let's show overview to manager/CEO */}
        {["manager", "ceo"].includes(role) && (
          <Link
            href="/dashboard"
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl transition-all text-sm font-medium ${
              pathname === "/dashboard"
                ? "bg-primary/10 text-primary font-bold shadow-2xs"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            }`}
          >
            <Home className="w-4 h-4 text-primary" />
            <span>ภาพรวม (Overview)</span>
          </Link>
        )}

        {/* Collapsible Menu Groups */}
        {menuGroups.map((group) => {
          const isOpen = !!openGroups[group.id];
          const hasActiveChild = group.items.some((item) => item.href === pathname);
          const GroupIcon = group.icon;

          return (
            <div key={group.id} className="pt-1">
              {/* Group Header Button */}
              <button
                type="button"
                onClick={() => toggleGroup(group.id)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  hasActiveChild
                    ? "text-primary bg-primary/5"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                }`}
              >
                <div className="flex items-center gap-2">
                  <GroupIcon className="w-3.5 h-3.5" />
                  <span>{group.title}</span>
                </div>
                <motion.div
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-3.5 h-3.5 text-muted-foreground/70" />
                </motion.div>
              </button>

              {/* Sub-menu Items Dropdown */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pl-3 pr-1 py-1 space-y-1 border-l-2 border-border/50 ml-4 my-1">
                      {group.items.map((item) => {
                        const isActive = pathname === item.href;
                        const ItemIcon = item.icon;

                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs transition-all ${
                              isActive
                                ? "bg-primary text-white font-bold shadow-xs scale-[1.02]"
                                : "text-muted-foreground hover:text-foreground hover:bg-muted/60 font-medium"
                            }`}
                          >
                            <ItemIcon className={`w-3.5 h-3.5 shrink-0 ${isActive ? "text-white" : ""}`} />
                            <span className="truncate">{item.name}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {/* AI Assistant (For CEO only as per role, or maybe manager too) */}
        {["manager", "ceo"].includes(role) && (
          <div className="pt-2">
            <Link
              href="/dashboard/ai-assistant"
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl transition-all text-sm font-medium ${
                pathname === "/dashboard/ai-assistant"
                  ? "bg-gradient-to-r from-[var(--color-pastel-orange)] to-[var(--color-pastel-red)] text-white font-bold shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
            >
              <Sparkles className={`w-4 h-4 ${pathname === "/dashboard/ai-assistant" ? "text-white" : "text-primary"}`} />
              <span>AI ผู้ช่วยส่วนตัว</span>
              <span className="ml-auto bg-primary/20 text-primary dark:text-orange-200 text-[10px] font-extrabold px-1.5 py-0.5 rounded-md">
                PRO
              </span>
            </Link>
          </div>
        )}
      </nav>

      {/* Bottom Profile and Settings */}
      <div className="p-3 border-t border-border/40 bg-card/60 flex flex-col gap-1">
        
        <div className="flex items-center justify-between px-3 py-2 bg-muted/30 rounded-xl mb-1">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <User className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-foreground">{user?.name || "ผู้ใช้งาน"}</p>
              <p className="text-[10px] text-muted-foreground capitalize">{user?.role}</p>
            </div>
          </div>
          <button onClick={logout} className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors" title="ออกจากระบบ">
            <LogOut className="w-4 h-4" />
          </button>
        </div>

        {["manager", "ceo"].includes(role) && (
          <Link
            href="/dashboard/settings"
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl transition-all text-sm font-medium ${
              pathname === "/dashboard/settings"
                ? "bg-primary/10 text-primary font-bold shadow-2xs"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            }`}
          >
            <Settings className="w-4 h-4 text-muted-foreground" />
            <span>ตั้งค่าระบบ (Settings)</span>
          </Link>
        )}
      </div>
    </aside>
  );
}
