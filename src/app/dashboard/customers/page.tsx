"use client";

import { sweetnessPreferences } from "@/lib/mock-data";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { Users, Heart, Sparkles, Clock, ShoppingCart, CupSoda } from "lucide-react";

// Sorted 0% -> 25% -> 50% -> 100% -> 125% with matching color tones
const COLORS = [
  "var(--color-pastel-blue)",   // 0%
  "var(--color-pastel-green)",  // 25%
  "var(--color-pastel-orange)", // 50%
  "var(--color-pastel-yellow)", // 100%
  "var(--color-pastel-red)",    // 125%
];

export default function CustomersPage() {
  // Ensure strict numerical sorting from 0% -> 125%
  const sortedSweetness = [...sweetnessPreferences].sort((a, b) => {
    const valA = parseInt(a.name.match(/\d+/)?.[0] || "0", 10);
    const valB = parseInt(b.name.match(/\d+/)?.[0] || "0", 10);
    return valA - valB;
  });

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground">ข้อมูลเชิงลึกลูกค้า (Customer Insights)</h2>
        <p className="text-sm text-muted-foreground mt-1">
          วิเคราะห์พฤติกรรมความชอบของลูกค้า เรียงลำดับระดับความหวาน 0% ➔ 125% เพื่อจัดโปรโมชั่นให้ตรงใจ
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sweetness Preference Pie Chart & Ranked Bar Card */}
        <div className="bg-card p-6 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                  <Heart className="w-5 h-5 text-destructive" />
                  สัดส่วนระดับความหวาน (เรียง 0% ➔ 125%)
                </h3>
                <p className="text-xs text-muted-foreground">จำแนกตามความหวานที่ลูกค้าสั่งซื้อจริง</p>
              </div>
              <span className="bg-[var(--color-pastel-orange)]/15 text-primary text-xs font-bold px-3 py-1 rounded-full">
                หวาน 50% ยอดนิยมอันดับ 1
              </span>
            </div>

            {/* Donut Chart */}
            <div className="h-[240px] w-full my-2">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sortedSweetness}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={95}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {sortedSweetness.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      borderRadius: "1rem",
                      border: "1px solid var(--border)",
                      boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                    }}
                    formatter={(value) => [`${value}% ของออเดอร์ทั้งหมด`, "สัดส่วน"]}
                  />
                  <Legend verticalAlign="bottom" height={36} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Sorted Progress Bars List: 0% -> 25% -> 50% -> 100% -> 125% */}
          <div className="space-y-3 pt-4 border-t border-border/40">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
              ลำดับความหวานจาก 0% ถึง 125%:
            </p>
            {sortedSweetness.map((item, idx) => (
              <div key={item.name} className="space-y-1">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="flex items-center gap-2 text-foreground">
                    <span
                      className="w-2.5 h-2.5 rounded-full inline-block"
                      style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                    />
                    {item.name}
                  </span>
                  <span className="text-foreground font-bold">{item.value}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2.5 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${item.value}%`,
                      backgroundColor: COLORS[idx % COLORS.length],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Behaviors Card */}
        <div className="bg-card p-6 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-foreground mb-1 flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              ข้อมูลพฤติกรรมลูกค้าโดยรวม (Customer Statistics)
            </h3>
            <p className="text-xs text-muted-foreground mb-6">สรุปข้อมูลเชิงสถิติเพื่อพัฒนาการบริการและเมนู</p>
          </div>

          <div className="space-y-5">
            <div className="p-4 rounded-2xl bg-muted/40 border border-border/40 hover:bg-muted/60 transition-colors">
              <p className="text-xs text-muted-foreground font-semibold flex items-center gap-1.5 mb-1">
                <Clock className="w-4 h-4 text-primary" /> ช่วงเวลาที่ลูกค้าร้านชานมหนาแน่นที่สุด
              </p>
              <p className="text-xl font-extrabold text-foreground">
                12:00 - 13:30 น.{" "}
                <span className="text-xs font-normal text-muted-foreground">(ช่วงพักเที่ยงวัยทำงาน & นักเรียน)</span>
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-muted/40 border border-border/40 hover:bg-muted/60 transition-colors">
              <p className="text-xs text-muted-foreground font-semibold flex items-center gap-1.5 mb-1">
                <Sparkles className="w-4 h-4 text-[var(--color-pastel-orange)]" /> ท็อปปิ้งยอดฮิตที่มักสั่งคู่กัน
              </p>
              <p className="text-xl font-extrabold text-[var(--color-pastel-orange)]">
                ไข่มุกดำ + บุกบราวน์ชูการ์{" "}
                <span className="text-xs font-normal text-muted-foreground">(72% ของออเดอร์ใส่ท็อปปิ้ง)</span>
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-muted/40 border border-border/40 hover:bg-muted/60 transition-colors">
              <p className="text-xs text-muted-foreground font-semibold flex items-center gap-1.5 mb-1">
                <CupSoda className="w-4 h-4 text-[var(--color-pastel-green)]" /> พฤติกรรมการเลือกระดับความหวาน
              </p>
              <p className="text-sm font-bold text-foreground">
                ลูกค้ากว่า <span className="text-primary font-extrabold">70%</span> นิยมสั่งหวานน้อย (25% และ 50%)
                เพื่อสุขภาพ
              </p>
            </div>

            <div>
              <p className="text-xs text-muted-foreground font-semibold flex items-center gap-1.5 mb-2">
                <ShoppingCart className="w-4 h-4 text-[var(--color-pastel-blue)]" /> ช่องทางการสั่งซื้อหลัก
              </p>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="text-foreground">หน้าร้าน (Walk-in)</span>
                    <span className="text-primary">65%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                    <div className="bg-primary h-full rounded-full transition-all duration-500" style={{ width: "65%" }} />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="text-foreground">เดลิเวอรี่ (Grab / Lineman / Shopee)</span>
                    <span className="text-[var(--color-pastel-green)]">35%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-[var(--color-pastel-green)] h-full rounded-full transition-all duration-500"
                      style={{ width: "35%" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
