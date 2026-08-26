"use client";

import Link from "next/link";
import { Settings, Palette, Menu } from "lucide-react";
import { useShopTheme, ThemeId } from "@/components/theme-provider";
import { useSidebar } from "@/lib/sidebar-context";

export function Header() {
  const { currentTheme, themes, setTheme } = useShopTheme();
  const { toggleMobile } = useSidebar();
  const currentThemeObj = themes.find((t) => t.id === currentTheme) || themes[0];

  return (
    <header className="h-16 border-b border-border bg-card/80 backdrop-blur-md flex items-center px-4 md:px-6 sticky top-0 z-10 w-full shrink-0 justify-between">
      <div className="flex items-center gap-3">
        {/* Mobile menu toggle */}
        <button 
          onClick={toggleMobile}
          className="md:hidden p-2 -ml-2 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
          aria-label="Toggle menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        
        <span className="text-xl hidden sm:block">🧋</span>
        <div className="flex flex-col">
          <h1 className="font-bold text-foreground text-sm leading-tight truncate max-w-[150px] sm:max-w-none">CEOS Bubble Tea & Cafe</h1>
          <span className="text-[11px] text-muted-foreground hidden sm:block">สาขาสยามสแควร์ &bull; เปิดบริการปกติ</span>
        </div>
      </div>

      <div className="flex items-center gap-2 md:gap-3">
        {/* Quick Theme Selector Dropdown in Header */}
        <div className="flex items-center gap-1.5 bg-muted/60 px-2 md:px-3 py-1.5 rounded-2xl border border-border/40 text-xs font-semibold">
          <Palette className="w-3.5 h-3.5 text-primary shrink-0" />
          <select
            value={currentTheme}
            onChange={(e) => setTheme(e.target.value as ThemeId)}
            className="bg-transparent border-none outline-none text-foreground font-medium text-xs cursor-pointer max-w-[70px] md:max-w-none"
          >
            {themes.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name.split(" ")[0]}
              </option>
            ))}
          </select>
        </div>

        {/* Settings Icon Link */}
        <Link
          href="/dashboard/settings"
          className="w-8 h-8 md:w-9 md:h-9 rounded-2xl bg-muted/50 hover:bg-muted border border-border/40 flex items-center justify-center text-muted-foreground hover:text-foreground transition-all shrink-0"
          title="ตั้งค่าระบบ"
        >
          <Settings className="w-4 h-4" />
        </Link>

        {/* Profile Avatar */}
        <Link href="/dashboard/settings" className="shrink-0">
          <div className="w-8 h-8 md:w-9 md:h-9 rounded-2xl bg-gradient-to-br from-[var(--color-pastel-orange)] to-[var(--color-pastel-red)] flex items-center justify-center text-white font-bold text-xs shadow-sm cursor-pointer hover:opacity-90 transition-opacity">
            CEO
          </div>
        </Link>
      </div>
    </header>
  );
}
