"use client";

import { useState, useEffect } from "react";
import { subscribeToDocument, subscribeToRecentOrders } from "@/lib/firebase-services";
import { RecentOrderItem } from "@/lib/mock-data";
import { AIInsightCard } from "@/components/ui/ai-insight-card";
import {
  TrendingUp,
  Store,
  ShoppingBag,
  Coins,
  Sparkles,
  Calendar,
  Receipt,
  CheckCircle2,
  Clock,
  Clock3,
} from "lucide-react";

export default function DashboardOverview() {
  const [salesByPeriod, setSalesByPeriod] = useState<any>(null);
  const [orders, setOrders] = useState<RecentOrderItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let loadedCount = 0;
    const checkLoaded = () => {
      loadedCount++;
      if (loadedCount === 2) setLoading(false);
    };

    const unsubSales = subscribeToDocument("dashboard_data", "salesByPeriod", (data) => {
      setSalesByPeriod(data);
      checkLoaded();
    });

    const unsubOrders = subscribeToRecentOrders((data) => {
      setOrders(data);
      checkLoaded();
    });

    return () => { unsubSales(); unsubOrders(); };
  }, []);

  if (loading || !salesByPeriod) {
    return <div className="p-8 text-center text-muted-foreground animate-pulse">กำลังโหลดข้อมูล Dashboard จาก Firebase...</div>;
  }

  // Calculate totals from array
  const todaySalesTotal = salesByPeriod.today.reduce((acc: number, curr: any) => acc + curr.sales, 0);
  const todayCupsTotal = salesByPeriod.today.reduce((acc: number, curr: any) => acc + curr.cups, 0);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground">ภาพรวมร้านชานม (Shop Overview)</h2>
          <p className="text-sm text-muted-foreground mt-1">
            สรุปยอดขาย ออเดอร์ล่าสุด และ AI วิเคราะห์สถานการณ์ร้านแบบ Real-time
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="bg-muted px-4 py-2 rounded-xl border border-border/50 shadow-inner flex items-center gap-2">
            <Calendar className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">วันนี้</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-card p-6 rounded-3xl border shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-pastel-blue)]/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-[var(--color-pastel-blue)]/20 transition-colors" />
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-muted-foreground">ยอดขายรวมวันนี้</h3>
            <div className="w-10 h-10 rounded-xl bg-[var(--color-pastel-blue)]/20 text-[var(--color-pastel-blue)] flex items-center justify-center">
              <Store className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-bold text-foreground">฿{todaySalesTotal.toLocaleString()}</p>
          <div className="mt-4 flex items-center text-sm font-medium text-[var(--color-pastel-green)]">
            <TrendingUp className="w-4 h-4 mr-1" />
            +15% จากเมื่อวาน
          </div>
        </div>

        <div className="bg-card p-6 rounded-3xl border shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-pastel-orange)]/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-[var(--color-pastel-orange)]/20 transition-colors" />
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-muted-foreground">จำนวนแก้ว</h3>
            <div className="w-10 h-10 rounded-xl bg-[var(--color-pastel-orange)]/20 text-[var(--color-pastel-orange)] flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-bold text-foreground">{todayCupsTotal.toLocaleString()}</p>
          <div className="mt-4 flex items-center text-sm font-medium text-[var(--color-pastel-green)]">
            <TrendingUp className="w-4 h-4 mr-1" />
            +8 แก้ว จากเมื่อวาน
          </div>
        </div>

        <div className="bg-card p-6 rounded-3xl border shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-pastel-green)]/10 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-[var(--color-pastel-green)]/20 transition-colors" />
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-muted-foreground">กำไรสุทธิโดยประมาณ</h3>
            <div className="w-10 h-10 rounded-xl bg-[var(--color-pastel-green)]/20 text-[var(--color-pastel-green)] flex items-center justify-center">
              <Coins className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-bold text-foreground">฿{Math.floor(todaySalesTotal * 0.45).toLocaleString()}</p>
          <div className="mt-4 flex items-center text-sm font-medium text-muted-foreground">
            Margin ~45%
          </div>
        </div>

        <div className="bg-gradient-to-br from-[var(--color-pastel-blue)]/10 to-[var(--color-pastel-purple)]/10 p-6 rounded-3xl border border-[var(--color-pastel-blue)]/20 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/40 dark:bg-black/20 rounded-full blur-2xl -mr-10 -mt-10" />
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground">AI สรุปผลงานวันนี้</h3>
            <div className="w-10 h-10 rounded-xl bg-white/50 dark:bg-black/30 text-primary flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
          </div>
          <p className="text-sm text-foreground/80 leading-relaxed font-medium">
            "ยอดขายช่วงบ่ายเติบโตดีมาก เมนูนมสดพ่นไฟทำยอดได้สูงสุด แนะนำให้เตรียมสต๊อกไข่มุกเพิ่มสำหรับช่วงเย็น"
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <AIInsightCard
            title="วิเคราะห์ยอดขายและเทรนด์ลูกค้าวันนี้"
            context="การวิเคราะห์ยอดขายและออเดอร์ล่าสุดของร้านชานม"
            summaryData={{
              todaySales: todaySalesTotal,
              ordersCount: orders.length,
              topRecent: orders[0]?.item,
            }}
          />

          <div className="bg-card p-6 rounded-3xl border shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-foreground">สัดส่วนยอดขายสัปดาห์นี้</h3>
              <div className="bg-muted px-3 py-1.5 rounded-lg text-xs font-semibold text-muted-foreground">
                เปรียบเทียบช่องทาง
              </div>
            </div>
            <div className="h-[250px] flex items-center justify-center">
              <div className="w-48 h-48 rounded-full border-[12px] border-[var(--color-pastel-blue)] relative flex items-center justify-center">
                <div className="absolute top-0 right-0 w-1/2 h-full border-[12px] border-[var(--color-pastel-orange)] rounded-r-full border-l-0" style={{ transformOrigin: 'left center', transform: 'rotate(45deg)' }} />
                <div className="text-center z-10 bg-card rounded-full w-32 h-32 flex flex-col items-center justify-center shadow-sm">
                  <span className="text-sm text-muted-foreground font-semibold">หน้าร้าน</span>
                  <span className="text-2xl font-bold text-foreground">65%</span>
                </div>
              </div>
            </div>
            <div className="flex justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[var(--color-pastel-blue)]" />
                <span className="text-sm font-medium">หน้าร้าน (65%)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-[var(--color-pastel-orange)]" />
                <span className="text-sm font-medium">เดลิเวอรี่ (35%)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-3xl border shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 pb-4 border-b border-border/50 bg-muted/20">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                <Receipt className="w-5 h-5 text-primary" />
                ออเดอร์ล่าสุด
              </h3>
              <button className="text-xs font-semibold text-primary hover:underline">ดูทั้งหมด</button>
            </div>
          </div>
          <div className="divide-y divide-border/50">
            {orders.length === 0 && (
              <div className="p-8 text-center text-muted-foreground">ไม่พบข้อมูลออเดอร์ล่าสุด กรุณาเพิ่มข้อมูลจำลองในฐานข้อมูล</div>
            )}
            {orders.map((order, i) => (
              <div key={order.id || i} className="p-4 flex items-center justify-between hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold ${order.status === 'Completed' ? 'bg-[var(--color-pastel-green)]/20 text-[var(--color-pastel-green)]' : 'bg-[var(--color-pastel-orange)]/20 text-[var(--color-pastel-orange)]'}`}>
                    {order.status === 'Completed' ? <CheckCircle2 className="w-5 h-5" /> : <Clock3 className="w-5 h-5" />}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{order.item}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3" /> {order.time} &bull; {order.id}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-foreground">฿{order.total}</p>
                  <p className={`text-xs font-semibold ${order.status === 'Completed' ? 'text-[var(--color-pastel-green)]' : 'text-[var(--color-pastel-orange)]'}`}>
                    {order.status === 'Completed' ? 'เสร็จสิ้น' : 'กำลังเตรียม'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
