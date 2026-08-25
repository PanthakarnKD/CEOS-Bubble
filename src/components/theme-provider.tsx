"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ThemeId = "orange" | "matcha" | "taro" | "ocean" | "strawberry";

export interface ThemeOption {
  id: ThemeId;
  name: string;
  nameEn: string;
  description: string;
  primaryColor: string;
  gradient: string;
  previewColors: string[];
}

export const themes: ThemeOption[] = [
  {
    id: "orange",
    name: "ส้มชานมไต้หวัน (Thai Milk Tea)",
    nameEn: "Taiwan Milk Tea Orange",
    description: "โทนสีส้มพาสเทลและเหลืองนวล อบอุ่น สดใส ตามแบบฉบับร้านชานมต้นตำรับ",
    primaryColor: "oklch(0.75 0.15 45)",
    gradient: "from-[oklch(0.85_0.1_50)] to-[oklch(0.93_0.1_90)]",
    previewColors: ["#f97316", "#fbbf24", "#fdba74"],
  },
  {
    id: "matcha",
    name: "เขียวมัทฉะอุจิ (Matcha Green)",
    nameEn: "Zen Matcha Green",
    description: "โทนสีเขียวใบชาละมุน สะอาดตา ให้ความรู้สึกผ่อนคลายและพรีเมียมสไตล์ญี่ปุ่น",
    primaryColor: "oklch(0.68 0.14 145)",
    gradient: "from-[oklch(0.75_0.12_140)] to-[oklch(0.92_0.08_120)]",
    previewColors: ["#10b981", "#34d399", "#a7f3d0"],
  },
  {
    id: "taro",
    name: "ม่วงเผือกหอม & เบอร์รี่ (Taro Lavender)",
    nameEn: "Taro & Berry Lavender",
    description: "โทนสีม่วงลาเวนเดอร์และชมพูพาสเทล น่ารัก หวานละมุน เหมาะกับคาเฟ่สมัยใหม่",
    primaryColor: "oklch(0.68 0.15 300)",
    gradient: "from-[oklch(0.72_0.14_310)] to-[oklch(0.92_0.08_320)]",
    previewColors: ["#a855f7", "#c084fc", "#f472b6"],
  },
  {
    id: "ocean",
    name: "ฟ้าโอเชี่ยนบรีซ (Ocean Blue)",
    nameEn: "Ocean Breeze Blue",
    description: "โทนสีฟ้าครามและน้ำทะเล สดชื่น สบายตา สร้างบรรยากาศโปร่งโล่งทันสมัย",
    primaryColor: "oklch(0.65 0.14 240)",
    gradient: "from-[oklch(0.72_0.13_235)] to-[oklch(0.92_0.08_200)]",
    previewColors: ["#0284c7", "#38bdf8", "#7dd3fc"],
  },
  {
    id: "strawberry",
    name: "ชมพูนมสตรอว์เบอร์รี่ (Strawberry Milk)",
    nameEn: "Strawberry Milk Pink",
    description: "โทนสีชมพูสตรอว์เบอร์รี่และพีช น่ารัก สดใส ดึงดูดสายตาลูกค้าวัยรุ่น",
    primaryColor: "oklch(0.72 0.18 15)",
    gradient: "from-[oklch(0.78_0.16_20)] to-[oklch(0.94_0.08_30)]",
    previewColors: ["#f43f5e", "#fb7185", "#fda4af"],
  },
];

interface ThemeContextType {
  currentTheme: ThemeId;
  setTheme: (theme: ThemeId) => void;
  themes: ThemeOption[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [currentTheme, setCurrentTheme] = useState<ThemeId>("orange");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const saved = localStorage.getItem("ceos-theme") as ThemeId;
    if (saved && ["orange", "matcha", "taro", "ocean", "strawberry"].includes(saved)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCurrentTheme(saved);
      document.documentElement.setAttribute("data-theme", saved);
    } else {
      document.documentElement.setAttribute("data-theme", "orange");
    }
  }, []);

  const handleSetTheme = (theme: ThemeId) => {
    setCurrentTheme(theme);
    localStorage.setItem("ceos-theme", theme);
    document.documentElement.setAttribute("data-theme", theme);
  };

  return (
    <ThemeContext.Provider value={{ currentTheme, setTheme: handleSetTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useShopTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useShopTheme must be used within a ThemeProvider");
  }
  return context;
}
