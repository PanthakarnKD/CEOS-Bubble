"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { useSidebar } from "@/lib/sidebar-context";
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
  User,
  PanelLeftClose,
  PanelLeftOpen,
  X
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
  const { isCollapsed, toggleCollapse, isMobileOpen, closeMobile } = useSidebar();
  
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

  // Handle collapsing all menus when sidebar is collapsed
  useEffect(() => {
    if (isCollapsed) {
      setOpenGroups({});
    }
  }, [isCollapsed]);

  const toggleGroup = (groupId: string) => {
    if (isCollapsed) {
      toggleCollapse(); // Expand sidebar when clicking a group icon
      setOpenGroups({ [groupId]: true });
    } else {
      setOpenGroups((prev) => ({
        ...prev,
        [groupId]: !prev[groupId],
      }));
    }
  };

  return (
    <aside 
      className={`fixed md:relative z-30 flex flex-col h-full shrink-0 select-none bg-card text-card-foreground border-r border-border transition-all duration-300 ease-in-out
        ${isCollapsed ? "w-20" : "w-64"}
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
      `}
    >
      {/* Brand Logo Header */}
      <div className={`p-4 pb-4 border-b border-border/40 flex items-center ${isCollapsed ? "justify-center" : "justify-between"}`}>
        <Link href="/dashboard" className="flex items-center gap-2.5 overflow-hidden">
          <div className="w-9 h-9 rounded-2xl bg-gradient-to-br from-[var(--color-pastel-orange)] to-[var(--color-pastel-red)] text-white flex shrink-0 items-center justify-center text-lg shadow-sm font-bold">
            🧋
          </div>
          {!isCollapsed && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="whitespace-nowrap">
              <h2 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-pastel-orange)] to-[var(--color-pastel-red)] leading-none">
                CEOS AI
              </h2>
              <span className="text-[10px] text-muted-foreground font-semibold tracking-wider uppercase">
                Bubble Tea Hub
              </span>
            </motion.div>
          )}
        </Link>
        
        {/* Mobile Close Button */}
        <button className="md:hidden p-1 rounded-md hover:bg-muted/50 text-muted-foreground" onClick={closeMobile}>
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Navigation Scroll Area */}
      <nav className="flex-1 px-3 py-3 space-y-1.5 overflow-y-auto scrollbar-none">
        
        {["manager", "ceo"].includes(role) && (
          <Link
            href="/dashboard"
            title={isCollapsed ? "ภาพรวม" : undefined}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl transition-all text-sm font-medium ${
              pathname === "/dashboard"
                ? "bg-primary/10 text-primary font-bold shadow-2xs"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            } ${isCollapsed ? "justify-center" : ""}`}
            onClick={() => isMobileOpen && closeMobile()}
          >
            <Home className="w-4 h-4 text-primary shrink-0" />
            {!isCollapsed && <span>ภาพรวม (Overview)</span>}
          </Link>
        )}

        {/* Collapsible Menu Groups */}
        {menuGroups.map((group) => {
          const isOpen = !!openGroups[group.id] && !isCollapsed;
          const hasActiveChild = group.items.some((item) => item.href === pathname);
          const GroupIcon = group.icon;

          return (
            <div key={group.id} className="pt-1">
              {/* Group Header Button */}
              <button
                type="button"
                onClick={() => toggleGroup(group.id)}
                title={isCollapsed ? group.title : undefined}
                className={`w-full flex items-center px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isCollapsed ? "justify-center" : "justify-between"
                } ${
                  hasActiveChild
                    ? "text-primary bg-primary/5"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
                }`}
              >
                <div className={`flex items-center gap-2 ${isCollapsed ? "justify-center" : ""}`}>
                  <GroupIcon className="w-4 h-4 shrink-0" />
                  {!isCollapsed && <span className="whitespace-nowrap">{group.title}</span>}
                </div>
                {!isCollapsed && (
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-3.5 h-3.5 text-muted-foreground/70" />
                  </motion.div>
                )}
              </button>

              {/* Sub-menu Items Dropdown */}
              <AnimatePresence initial={false}>
                {isOpen && !isCollapsed && (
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
                            onClick={() => isMobileOpen && closeMobile()}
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

        {/* AI Assistant */}
        {["manager", "ceo"].includes(role) && (
          <div className="pt-2">
            <Link
              href="/dashboard/ai-assistant"
              title={isCollapsed ? "AI ผู้ช่วยส่วนตัว" : undefined}
              onClick={() => isMobileOpen && closeMobile()}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl transition-all text-sm font-medium ${
                pathname === "/dashboard/ai-assistant"
                  ? "bg-gradient-to-r from-[var(--color-pastel-orange)] to-[var(--color-pastel-red)] text-white font-bold shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              } ${isCollapsed ? "justify-center" : ""}`}
            >
              <Sparkles className={`w-4 h-4 shrink-0 ${pathname === "/dashboard/ai-assistant" ? "text-white" : "text-primary"}`} />
              {!isCollapsed && (
                <>
                  <span className="whitespace-nowrap">AI ผู้ช่วยส่วนตัว</span>
                  <span className="ml-auto bg-primary/20 text-primary dark:text-orange-200 text-[10px] font-extrabold px-1.5 py-0.5 rounded-md">
                    PRO
                  </span>
                </>
              )}
            </Link>
          </div>
        )}
      </nav>

      {/* Collapse Toggle Button (Desktop Only) */}
      <div className="hidden md:flex justify-end p-2 border-t border-border/40">
        <button 
          onClick={toggleCollapse}
          className="p-1.5 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors w-full flex justify-center"
          title={isCollapsed ? "ขยายเมนู" : "ย่อเมนู"}
        >
          {isCollapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
        </button>
      </div>

      {/* Bottom Profile and Settings */}
      <div className="p-3 border-t border-border/40 bg-card/60 flex flex-col gap-1">
        
        <div className={`flex items-center ${isCollapsed ? "justify-center" : "justify-between"} px-3 py-2 bg-muted/30 rounded-xl mb-1 transition-all`}>
          <div className={`flex items-center gap-2 ${isCollapsed ? "justify-center w-full" : ""}`}>
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <User className="w-4 h-4" />
            </div>
            {!isCollapsed && (
              <div className="overflow-hidden whitespace-nowrap">
                <p className="text-xs font-bold text-foreground truncate">{user?.name || "ผู้ใช้งาน"}</p>
                <p className="text-[10px] text-muted-foreground capitalize">{user?.role}</p>
              </div>
            )}
          </div>
          {!isCollapsed && (
            <button onClick={logout} className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors shrink-0" title="ออกจากระบบ">
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
        
        {isCollapsed && (
           <button onClick={logout} className="p-2 mx-auto text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors flex justify-center w-full mt-1" title="ออกจากระบบ">
             <LogOut className="w-4 h-4" />
           </button>
        )}

        {["manager", "ceo"].includes(role) && (
          <Link
            href="/dashboard/settings"
            title={isCollapsed ? "ตั้งค่าระบบ" : undefined}
            onClick={() => isMobileOpen && closeMobile()}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-2xl transition-all text-sm font-medium ${
              pathname === "/dashboard/settings"
                ? "bg-primary/10 text-primary font-bold shadow-2xs"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            } ${isCollapsed ? "justify-center" : ""}`}
          >
            <Settings className="w-4 h-4 text-muted-foreground shrink-0" />
            {!isCollapsed && <span className="whitespace-nowrap">ตั้งค่าระบบ (Settings)</span>}
          </Link>
        )}
      </div>
    </aside>
  );
}
