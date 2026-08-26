"use client";

import { useState, useEffect } from "react";
import { subscribeToDocument } from "@/lib/firebase-services";
import { AIInsightCard } from "@/components/ui/ai-insight-card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area,
} from "recharts";
import {
  Calendar,
  Filter,
  TrendingUp,
  CupSoda,
  DollarSign,
  ArrowUpRight,
  Sparkles,
  ShoppingBag,
} from "lucide-react";

type PeriodType = "today" | "7days" | "30days";

export default function SalesPage() {
  const [selectedPeriod, setSelectedPeriod] = useState<PeriodType>("today");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [chartType, setChartType] = useState<"area" | "bar">("area");
  
  const [salesByPeriod, setSalesByPeriod] = useState<any>(null);
  const [productsByCategory, setProductsByCategory] = useState<any>(null);
  const [menuCategories, setMenuCategories] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let loadedCount = 0;
    const checkLoaded = () => {
      loadedCount++;
      if (loadedCount === 3) setLoading(false);
    };

    const unsub1 = subscribeToDocument("dashboard_data", "salesByPeriod", (data) => {
      setSalesByPeriod(data);
      checkLoaded();
    });
    const unsub2 = subscribeToDocument("dashboard_data", "productsByCategory", (data) => {
      setProductsByCategory(data);
      checkLoaded();
    });
    const unsub3 = subscribeToDocument("dashboard_data", "menuCategories", (data: any) => {
      setMenuCategories(data?.data || []);
      checkLoaded();
    });

    return () => { unsub1(); unsub2(); unsub3(); };
  }, []);

  if (loading) {
    return <div className="p-8 text-center text-muted-foreground animate-pulse">กำลังโหลดข้อมูล Sales Analysis จาก Firebase...</div>;
  }

  // Compute dynamic stats
  const activeSalesData = salesByPeriod?.[selectedPeriod] || [];
  const totalSales = activeSalesData.reduce((acc: any, curr: any) => acc + curr.sales, 0);
  const totalCups = activeSalesData.reduce((acc: any, curr: any) => acc + curr.cups, 0);
  const avgCupPrice = Math.round(totalSales / (totalCups || 1));

  const activeProducts = productsByCategory?.[selectedCategory] || productsByCategory?.all || [];

  const periodLabels: Record<PeriodType, string> = {
    today: "วันนี้ (Today)",
    "7days": "7 วันย้อนหลัง (7 Days)",
    "30days": "30 วันล่าสุด (30 Days)",
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
      {/* Header & Main Date Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground">วิเคราะห์ยอดขาย (Sales Analysis)</h2>
          <p className="text-sm text-muted-foreground mt-1">
            ดูภาพรวมยอดขาย ยอดจำหน่ายแก้ว และสินค้าขายดีตามช่วงเวลาและหมวดหมู่
          </p>
        </div>

        {/* Date Filter Tabs */}
        <div className="flex items-center gap-1.5 bg-muted/60 p-1.5 rounded-2xl border border-border/40 self-start md:self-auto shadow-inner">
          <Calendar className="w-4 h-4 ml-2 mr-1 text-muted-foreground hidden sm:block" />
          {(["today", "7days", "30days"] as PeriodType[]).map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                selectedPeriod === period
                  ? "bg-white dark:bg-card text-primary shadow-sm scale-100"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {periodLabels[period]}
            </button>
          ))}
        </div>
      </div>

      {/* Floating Metric Summary Cards with Pop Effect */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-card p-6 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-pastel-orange)]/15 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-muted-foreground">ยอดขายรวม ({periodLabels[selectedPeriod]})</span>
            <div className="w-9 h-9 rounded-xl bg-[var(--color-pastel-orange)]/20 text-primary flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-foreground">฿{totalSales.toLocaleString()}</p>
          <div className="mt-3 flex items-center text-xs text-[var(--color-pastel-green)] font-semibold">
            <ArrowUpRight className="w-4 h-4 mr-1" />
            <span>+14.8% เทียบกับช่วงก่อนหน้า</span>
          </div>
        </div>

        <div className="bg-card p-6 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-pastel-blue)]/15 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-muted-foreground">จำนวนแก้วที่ขายได้</span>
            <div className="w-9 h-9 rounded-xl bg-[var(--color-pastel-blue)]/20 text-[var(--color-pastel-blue)] flex items-center justify-center">
              <CupSoda className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-foreground">{totalCups.toLocaleString()} <span className="text-sm font-normal text-muted-foreground">แก้ว</span></p>
          <div className="mt-3 flex items-center text-xs text-[var(--color-pastel-green)] font-semibold">
            <ArrowUpRight className="w-4 h-4 mr-1" />
            <span>เฉลี่ยวันละ {Math.round(totalCups / (selectedPeriod === "30days" ? 30 : selectedPeriod === "7days" ? 7 : 1))} แก้ว</span>
          </div>
        </div>

        <div className="bg-card p-6 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-pastel-green)]/15 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-muted-foreground">ราคาเฉลี่ยต่อแก้ว (Ticket Size)</span>
            <div className="w-9 h-9 rounded-xl bg-[var(--color-pastel-green)]/20 text-[var(--color-pastel-green)] flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-foreground">฿{avgCupPrice} <span className="text-sm font-normal text-muted-foreground">/ แก้ว</span></p>
          <div className="mt-3 flex items-center text-xs text-muted-foreground">
            <span>ลูกค้าส่วนใหญ่สั่งพร้อมท็อปปิ้ง (+10-15฿)</span>
          </div>
        </div>
      </div>

      {/* Real-time AI Sales Strategy Insight */}
      <AIInsightCard
        title={`วิเคราะห์ยอดขายและกลยุทธ์ (${periodLabels[selectedPeriod]})`}
        context={`การวิเคราะห์ยอดขายร้านชานม ช่วงเวลา: ${periodLabels[selectedPeriod]}`}
        summaryData={{
          period: periodLabels[selectedPeriod],
          totalSales: `฿${totalSales.toLocaleString()}`,
          totalCups: `${totalCups.toLocaleString()} แก้ว`,
          avgCupPrice: `฿${avgCupPrice}/แก้ว`,
          topItem: activeProducts[0]?.name,
          topItemSales: `${activeProducts[0]?.sales} แก้ว`,
          selectedCategory: selectedCategory,
        }}
        defaultInsight={`ยอดขาย${periodLabels[selectedPeriod]}อยู่ที่ ฿${totalSales.toLocaleString()} (${totalCups.toLocaleString()} แก้ว) โดย ${activeProducts[0]?.name || "ชานมไต้หวัน"} มียอดขายสูงสุด แนะนำให้จัดเซ็ตคู่กับท็อปปิ้งเพื่อดัน Ticket Size ให้เกิน ฿${avgCupPrice + 15} ครับ`}
      />

      {/* Main Charts & Menu Category Filter Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Interactive Sales Trends Chart */}
        <div className="lg:col-span-2 bg-card p-6 rounded-3xl border shadow-sm hover:shadow-md transition-shadow">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                แนวโน้มยอดขาย ({periodLabels[selectedPeriod]})
              </h3>
              <p className="text-xs text-muted-foreground">แสดงข้อมูลยอดขาย (บาท) ตามช่วงเวลา</p>
            </div>

            {/* Chart Type Toggle */}
            <div className="flex items-center gap-1 bg-muted p-1 rounded-xl self-start sm:self-auto text-xs font-medium">
              <button
                onClick={() => setChartType("area")}
                className={`px-3 py-1 rounded-lg transition-all ${
                  chartType === "area" ? "bg-white dark:bg-card text-foreground shadow-xs" : "text-muted-foreground"
                }`}
              >
                กราฟเส้น (Area)
              </button>
              <button
                onClick={() => setChartType("bar")}
                className={`px-3 py-1 rounded-lg transition-all ${
                  chartType === "bar" ? "bg-white dark:bg-card text-foreground shadow-xs" : "text-muted-foreground"
                }`}
              >
                กราฟแท่ง (Bar)
              </button>
            </div>
          </div>

          <div className="h-[320px] w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              {chartType === "area" ? (
                <AreaChart data={activeSalesData} margin={{ top: 10, right: 20, bottom: 5, left: 0 }}>
                  <defs>
                    <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--color-pastel-orange)" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="var(--color-pastel-orange)" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid stroke="#ccc" strokeDasharray="4 4" opacity={0.15} />
                  <XAxis dataKey="label" stroke="var(--foreground)" opacity={0.6} tickLine={false} axisLine={false} />
                  <YAxis
                    stroke="var(--foreground)"
                    opacity={0.6}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(val) => (val >= 1000 ? `${val / 1000}k` : val)}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      borderRadius: "1rem",
                      border: "1px solid var(--border)",
                      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                    }}
                    formatter={(val: any) => [`฿${Number(val).toLocaleString()}`, "ยอดขาย"]}
                    labelFormatter={(label) => `ช่วงเวลา: ${label}`}
                  />
                  <Area
                    type="monotone"
                    dataKey="sales"
                    stroke="var(--color-pastel-orange)"
                    strokeWidth={3.5}
                    fillOpacity={1}
                    fill="url(#salesGradient)"
                  />
                </AreaChart>
              ) : (
                <BarChart data={activeSalesData} margin={{ top: 10, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid stroke="#ccc" strokeDasharray="4 4" opacity={0.15} />
                  <XAxis dataKey="label" stroke="var(--foreground)" opacity={0.6} tickLine={false} axisLine={false} />
                  <YAxis
                    stroke="var(--foreground)"
                    opacity={0.6}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(val) => (val >= 1000 ? `${val / 1000}k` : val)}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      borderRadius: "1rem",
                      border: "1px solid var(--border)",
                      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                    }}
                    formatter={(val: any) => [`฿${Number(val).toLocaleString()}`, "ยอดขาย"]}
                    labelFormatter={(label) => `ช่วงเวลา: ${label}`}
                  />
                  <Bar dataKey="sales" fill="var(--color-pastel-orange)" radius={[8, 8, 0, 0]} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right Column: Menu Filter & Top Products Ranking */}
        <div className="bg-card p-6 rounded-3xl border shadow-sm hover:shadow-md transition-shadow flex flex-col">
          <div className="mb-4">
            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-primary" />
              อันดับเมนูขายดี
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">เลือกหมวดหมู่เพื่อกรองรายการเมนู</p>
          </div>

          {/* Menu Category Filter Dropdown/Pills */}
          <div className="flex gap-1.5 overflow-x-auto pb-3 mb-4 scrollbar-none">
            {menuCategories?.map((category: any) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all ${
                  selectedCategory === category.id
                    ? "bg-primary text-white shadow-xs"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {category.name?.split(" ")[0]}
              </button>
            ))}
          </div>

          {/* Ranked Product List with Growth Badges */}
          <div className="space-y-3.5 flex-1 overflow-y-auto max-h-[300px] pr-1">
            {activeProducts.map((product: any, i: number) => (
              <div
                key={product.id}
                className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-muted/40 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                      i === 0
                        ? "bg-[var(--color-pastel-orange)] text-white shadow-sm"
                        : i === 1
                        ? "bg-[var(--color-pastel-yellow)] text-foreground"
                        : i === 2
                        ? "bg-[var(--color-pastel-blue)] text-white"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {i + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-foreground text-sm group-hover:text-primary transition-colors">
                      {product.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{product.sales} แก้ว</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-foreground text-sm">฿{product.revenue.toLocaleString()}</p>
                  <span className="text-[11px] text-[var(--color-pastel-green)] font-semibold">
                    {product.growth}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
