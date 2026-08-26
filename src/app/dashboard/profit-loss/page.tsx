"use client";

import { useState, useEffect } from "react";
import { subscribeToDocument } from "@/lib/firebase-services";
import { AIInsightCard } from "@/components/ui/ai-insight-card";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from "recharts";
import {
  TrendingUp,
  DollarSign,
  PieChart as PieChartIcon,
  ArrowUpRight,
  Sparkles,
  Receipt,
  Wallet,
  Coins,
  Percent,
  Calendar,
  Building2,
  Users,
  Store,
  Truck,
} from "lucide-react";

type Period = "this_month" | "last_month" | "this_year";

export default function ProfitLossPage() {
  const [selectedPeriod, setSelectedPeriod] = useState<Period>("this_month");
  const [viewType, setViewType] = useState<"bar" | "line">("bar");
  const [loading, setLoading] = useState(true);

  const [plPeriodSummary, setPlPeriodSummary] = useState<any>(null);
  const [profitLossMonthly, setProfitLossMonthly] = useState<any>(null);
  const [expenseBreakdown, setExpenseBreakdown] = useState<any>(null);

  useEffect(() => {
    let loadedCount = 0;
    const checkLoaded = () => {
      loadedCount++;
      if (loadedCount === 3) setLoading(false);
    };

    const unsub1 = subscribeToDocument("dashboard_data", "plPeriodSummary", (data) => {
      setPlPeriodSummary(data);
      checkLoaded();
    });
    const unsub2 = subscribeToDocument("dashboard_data", "profitLossMonthly", (data: any) => {
      setProfitLossMonthly(data?.data || []);
      checkLoaded();
    });
    const unsub3 = subscribeToDocument("dashboard_data", "expenseBreakdown", (data: any) => {
      setExpenseBreakdown(data?.data || []);
      checkLoaded();
    });

    return () => { unsub1(); unsub2(); unsub3(); };
  }, []);

  if (loading || !plPeriodSummary) {
    return <div className="p-8 text-center text-muted-foreground animate-pulse">กำลังโหลดข้อมูล P&L จาก Firebase...</div>;
  }

  const summary = plPeriodSummary[selectedPeriod];

  const periodLabels: Record<Period, string> = {
    this_month: "เดือนที่ 3 (มิ.ย. ปัจจุบัน)",
    last_month: "เดือนที่ 2 (พ.ค. เติบโต)",
    this_year: "รวม 3 เดือน (เม.ย. - มิ.ย.)",
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
      {/* Header & Date Range Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground">กำไร-ขาดทุน (Profit & Loss)</h2>
          <p className="text-sm text-muted-foreground mt-1">
            วิเคราะห์โครงสร้างรายรับ ต้นทุนวัตถุดิบชานม ค่าใช้จ่ายดำเนินการ และกำไรสุทธิแบบละเอียด
          </p>
        </div>

        <div className="flex items-center gap-1.5 bg-muted/60 p-1.5 rounded-2xl border border-border/40 self-start md:self-auto shadow-inner">
          <Calendar className="w-4 h-4 ml-2 mr-1 text-muted-foreground hidden sm:block" />
          {(["this_month", "last_month", "this_year"] as Period[]).map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 cursor-pointer ${
                selectedPeriod === period
                  ? "bg-white dark:bg-card text-primary shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {periodLabels[period]}
            </button>
          ))}
        </div>
      </div>

      {/* Floating Metric Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* 1. Total Revenue */}
        <div className="bg-card p-6 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-pastel-blue)]/15 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-muted-foreground">รายได้รวม (Total Revenue)</span>
            <div className="w-9 h-9 rounded-xl bg-[var(--color-pastel-blue)]/20 text-[var(--color-pastel-blue)] flex items-center justify-center">
              <Store className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-foreground">฿{summary.revenue.toLocaleString()}</p>
          <div className="mt-3 flex items-center text-xs text-[var(--color-pastel-green)] font-semibold">
            <ArrowUpRight className="w-4 h-4 mr-1" />
            <span>{summary.growth} เทียบช่วงก่อนหน้า</span>
          </div>
        </div>

        {/* 2. Cost of Goods (COGS) */}
        <div className="bg-card p-6 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-pastel-orange)]/15 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-muted-foreground">ต้นทุนวัตถุดิบ (COGS)</span>
            <div className="w-9 h-9 rounded-xl bg-[var(--color-pastel-orange)]/20 text-primary flex items-center justify-center">
              <Receipt className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-foreground">฿{summary.cogs.toLocaleString()}</p>
          <div className="mt-3 flex items-center text-xs text-muted-foreground font-medium">
            <span>กำไรขั้นต้น {summary.grossMargin}%</span>
          </div>
        </div>

        {/* 3. Operating Expenses (OPEX) */}
        <div className="bg-card p-6 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-pastel-red)]/15 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-muted-foreground">ค่าใช้จ่ายดำเนินงาน (OPEX)</span>
            <div className="w-9 h-9 rounded-xl bg-[var(--color-pastel-red)]/20 text-destructive flex items-center justify-center">
              <Wallet className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-foreground">฿{summary.opex.toLocaleString()}</p>
          <div className="mt-3 flex items-center text-xs text-muted-foreground font-medium">
            <span>ค่าแรง, เช่าร้าน, GP เดลิเวอรี่</span>
          </div>
        </div>

        {/* 4. Net Profit */}
        <div className="bg-gradient-to-br from-[var(--color-pastel-green)]/15 to-[var(--color-pastel-yellow)]/15 p-6 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-pastel-green)]/20 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-foreground">กำไรสุทธิ (Net Profit)</span>
            <div className="w-9 h-9 rounded-xl bg-[var(--color-pastel-green)]/30 text-[var(--color-pastel-green)] flex items-center justify-center font-bold">
              <Coins className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-[var(--color-pastel-green)]">฿{summary.netProfit.toLocaleString()}</p>
          <div className="mt-3 flex items-center justify-between text-xs font-bold text-foreground/80">
            <span>Net Margin: {summary.netMargin}%</span>
            <span>฿{summary.avgProfitPerCup}/แก้ว</span>
          </div>
        </div>
      </div>

      {/* Real-time AI Profit Optimization Insight */}
      <AIInsightCard
        title={`วิเคราะห์โครงสร้างต้นทุนและกำไร (${periodLabels[selectedPeriod]})`}
        context={`การวิเคราะห์กำไร-ขาดทุน (P&L) ร้านชานมไข่มุก ช่วงเวลา: ${periodLabels[selectedPeriod]}`}
        summaryData={{
          period: periodLabels[selectedPeriod],
          revenue: `฿${summary.revenue.toLocaleString()}`,
          cogs: `฿${summary.cogs.toLocaleString()} (Food Cost ${Math.round((summary.cogs / summary.revenue) * 100)}%)`,
          opex: `฿${summary.opex.toLocaleString()}`,
          grossMargin: `${summary.grossMargin}%`,
          netProfit: `฿${summary.netProfit.toLocaleString()}`,
          netMargin: `${summary.netMargin}%`,
          deliveryGPPercentage: "18% ของรายจ่ายทั้งหมด",
        }}
        defaultInsight={`เดือนนี้ค่า GP เดลิเวอรี่คิดเป็น 18% ของรายจ่ายทั้งหมด แนะนำให้จัดโปรโมชั่น 'สะสมแต้มซื้อหน้าร้าน 10 ฟรี 1' เพื่อดึงดูดลูกค้าสั่ง Walk-in จะช่วยประหยัดค่า GP และเพิ่มกำไรสุทธิได้ประมาณ +12,400 บาท/เดือนครับ`}
      />

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Monthly Trend (Revenue vs Costs vs Profit) */}
        <div className="lg:col-span-2 bg-card p-6 rounded-3xl border shadow-sm hover:shadow-md transition-shadow">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                แนวโน้มรายรับ - ต้นทุน - กำไรรายเดือน
              </h3>
              <p className="text-xs text-muted-foreground">เปรียบเทียบผลประกอบการ 6 เดือนย้อนหลัง</p>
            </div>

            <div className="flex items-center gap-1 bg-muted p-1 rounded-xl text-xs font-medium self-start sm:self-auto">
              <button
                onClick={() => setViewType("bar")}
                className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                  viewType === "bar" ? "bg-white dark:bg-card text-foreground shadow-xs" : "text-muted-foreground"
                }`}
              >
                กราฟแท่ง (Bar)
              </button>
              <button
                onClick={() => setViewType("line")}
                className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
                  viewType === "line" ? "bg-white dark:bg-card text-foreground shadow-xs" : "text-muted-foreground"
                }`}
              >
                กราฟเส้น (Line)
              </button>
            </div>
          </div>

          <div className="h-[320px] w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              {viewType === "bar" ? (
                <BarChart data={profitLossMonthly} margin={{ top: 10, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid stroke="#ccc" strokeDasharray="4 4" opacity={0.15} />
                  <XAxis dataKey="month" stroke="var(--foreground)" opacity={0.6} tickLine={false} axisLine={false} />
                  <YAxis
                    stroke="var(--foreground)"
                    opacity={0.6}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(val) => `${val / 1000}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      borderRadius: "1rem",
                      border: "1px solid var(--border)",
                      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                    }}
                    formatter={(val: any, name: any) => [
                      `฿${Number(val).toLocaleString()}`,
                      name === "revenue"
                        ? "รายได้รวม"
                        : name === "cogs"
                        ? "ต้นทุนวัตถุดิบ"
                        : name === "opex"
                        ? "ค่าใช้จ่ายดำเนินงาน"
                        : "กำไรสุทธิ",
                    ]}
                  />
                  <Legend
                    verticalAlign="top"
                    height={36}
                    formatter={(val) =>
                      val === "revenue"
                        ? "รายได้รวม"
                        : val === "cogs"
                        ? "ต้นทุนวัตถุดิบ"
                        : val === "opex"
                        ? "ค่าใช้จ่ายดำเนินงาน"
                        : "กำไรสุทธิ"
                    }
                  />
                  <Bar dataKey="revenue" fill="var(--color-pastel-blue)" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="cogs" fill="var(--color-pastel-orange)" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="profit" fill="var(--color-pastel-green)" radius={[6, 6, 0, 0]} />
                </BarChart>
              ) : (
                <LineChart data={profitLossMonthly} margin={{ top: 10, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid stroke="#ccc" strokeDasharray="4 4" opacity={0.15} />
                  <XAxis dataKey="month" stroke="var(--foreground)" opacity={0.6} tickLine={false} axisLine={false} />
                  <YAxis
                    stroke="var(--foreground)"
                    opacity={0.6}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(val) => `${val / 1000}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--card)",
                      borderRadius: "1rem",
                      border: "1px solid var(--border)",
                      boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)",
                    }}
                    formatter={(val: any, name: any) => [
                      `฿${Number(val).toLocaleString()}`,
                      name === "revenue"
                        ? "รายได้รวม"
                        : name === "cogs"
                        ? "ต้นทุนวัตถุดิบ"
                        : name === "opex"
                        ? "ค่าใช้จ่ายดำเนินงาน"
                        : "กำไรสุทธิ",
                    ]}
                  />
                  <Legend
                    verticalAlign="top"
                    height={36}
                    formatter={(val) =>
                      val === "revenue"
                        ? "รายได้รวม"
                        : val === "cogs"
                        ? "ต้นทุนวัตถุดิบ"
                        : val === "opex"
                        ? "ค่าใช้จ่ายดำเนินงาน"
                        : "กำไรสุทธิ"
                    }
                  />
                  <Line type="monotone" dataKey="revenue" stroke="var(--color-pastel-blue)" strokeWidth={3} />
                  <Line type="monotone" dataKey="cogs" stroke="var(--color-pastel-orange)" strokeWidth={3} />
                  <Line type="monotone" dataKey="profit" stroke="var(--color-pastel-green)" strokeWidth={3.5} />
                </LineChart>
              )}
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right: Expense Breakdown Donut Chart */}
        <div className="bg-card p-6 rounded-3xl border shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
              <PieChartIcon className="w-5 h-5 text-[var(--color-pastel-orange)]" />
              โครงสร้างต้นทุนและค่าใช้จ่าย
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">สัดส่วนค่าใช้จ่ายประจำเดือน</p>
          </div>

          <div className="h-[220px] w-full my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={expenseBreakdown}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="percentage"
                >
                  {expenseBreakdown.map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    borderRadius: "1rem",
                    border: "1px solid var(--border)",
                  }}
                  formatter={(val: any, name: any, item: any) => [
                    `฿${item.payload.amount.toLocaleString()} (${val}%)`,
                    item.payload.name,
                  ]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Mini Legend List */}
          <div className="space-y-2 text-xs border-t border-border/40 pt-3 max-h-[140px] overflow-y-auto pr-1">
            {expenseBreakdown.map((exp: any, i: number) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: exp.color }} />
                  <span className="text-muted-foreground truncate max-w-[150px]">{exp.name}</span>
                </div>
                <span className="font-semibold text-foreground">฿{exp.amount.toLocaleString()} ({exp.percentage}%)</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Simplified Income Statement (งบกำไรขาดทุนอย่างย่อ) */}
      <div className="bg-card rounded-3xl border shadow-sm overflow-hidden hover:shadow-md transition-shadow">
        <div className="p-6 border-b border-border/50 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-foreground flex items-center gap-2">
              <Receipt className="w-5 h-5 text-primary" />
              รายงานงบกำไรขาดทุนจำลอง ({periodLabels[selectedPeriod]})
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">จำแนกรายรับและค่าใช้จ่ายตามมาตรฐานบัญชีร้านค้า</p>
          </div>
        </div>

        <div className="divide-y divide-border/50 text-sm">
          {/* Revenue */}
          <div className="p-4 bg-muted/20 flex justify-between items-center font-bold text-foreground">
            <span className="flex items-center gap-2">
              <Store className="w-4 h-4 text-[var(--color-pastel-blue)]" />
              1. รายได้จากการขายรวม (Total Revenue)
            </span>
            <span className="text-base text-primary">฿{summary.revenue.toLocaleString()}</span>
          </div>
          <div className="px-8 py-2.5 flex justify-between text-xs text-muted-foreground">
            <span>&bull; ยอดขายหน้าร้าน (Walk-in 65%)</span>
            <span>฿{(summary.revenue * 0.65).toLocaleString()}</span>
          </div>
          <div className="px-8 py-2.5 flex justify-between text-xs text-muted-foreground">
            <span>&bull; ยอดขายเดลิเวอรี่ (Grab / Lineman 35%)</span>
            <span>฿{(summary.revenue * 0.35).toLocaleString()}</span>
          </div>

          {/* COGS */}
          <div className="p-4 flex justify-between items-center font-bold text-foreground">
            <span className="flex items-center gap-2 text-destructive">
              <Receipt className="w-4 h-4" />
              2. ต้นทุนขาย (Cost of Goods Sold - COGS)
            </span>
            <span className="text-destructive">-฿{summary.cogs.toLocaleString()}</span>
          </div>
          <div className="px-8 py-2.5 flex justify-between text-xs text-muted-foreground">
            <span>&bull; วัตถุดิบชา ไข่มุก นม ไซรัป</span>
            <span>-฿{(summary.cogs * 0.85).toLocaleString()}</span>
          </div>
          <div className="px-8 py-2.5 flex justify-between text-xs text-muted-foreground">
            <span>&bull; บรรจุภัณฑ์ แก้ว หลอด ถุงหิ้ว</span>
            <span>-฿{(summary.cogs * 0.15).toLocaleString()}</span>
          </div>

          {/* Gross Profit */}
          <div className="p-4 bg-primary/5 flex justify-between items-center font-bold text-primary">
            <span>3. กำไรขั้นต้น (Gross Profit)</span>
            <span>฿{summary.grossProfit.toLocaleString()} ({summary.grossMargin}%)</span>
          </div>

          {/* OPEX */}
          <div className="p-4 flex justify-between items-center font-bold text-foreground">
            <span className="flex items-center gap-2 text-destructive">
              <Building2 className="w-4 h-4" />
              4. ค่าใช้จ่ายในการดำเนินงาน (Operating Expenses)
            </span>
            <span className="text-destructive">-฿{summary.opex.toLocaleString()}</span>
          </div>
          <div className="px-8 py-2.5 flex justify-between text-xs text-muted-foreground">
            <span>&bull; เงินเดือนและค่าจ้างพนักงาน</span>
            <span>-฿84,000</span>
          </div>
          <div className="px-8 py-2.5 flex justify-between text-xs text-muted-foreground">
            <span>&bull; ค่า GP เดลิเวอรี่ (30%)</span>
            <span>-฿75,600</span>
          </div>
          <div className="px-8 py-2.5 flex justify-between text-xs text-muted-foreground">
            <span>&bull; ค่าเช่าสถานที่</span>
            <span>-฿45,000</span>
          </div>
          <div className="px-8 py-2.5 flex justify-between text-xs text-muted-foreground">
            <span>&bull; ค่าน้ำ ค่าไฟ และอื่นๆ</span>
            <span>-฿29,400</span>
          </div>

          {/* Net Profit */}
          <div className="p-5 bg-[var(--color-pastel-green)]/15 flex justify-between items-center font-extrabold text-foreground text-base">
            <span className="flex items-center gap-2 text-[var(--color-pastel-green)]">
              <Coins className="w-5 h-5" />
              5. กำไรสุทธิหลังหักค่าใช้จ่าย (Net Profit)
            </span>
            <span className="text-xl text-[var(--color-pastel-green)]">
              ฿{summary.netProfit.toLocaleString()}{" "}
              <span className="text-xs font-semibold text-foreground/70">({summary.netMargin}%)</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
