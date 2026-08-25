"use client";

import { useState } from "react";
import { initialExpenses, ExpenseItem } from "@/lib/mock-data";
import {
  Receipt,
  Plus,
  Search,
  Filter,
  Building2,
  Landmark,
  Clock,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  Calendar,
  CreditCard,
  Trash2,
  Repeat,
  DollarSign,
  ArrowUpRight,
  TrendingDown,
  X,
  FileText,
  Percent,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function FinancePage() {
  const [expenses, setExpenses] = useState<ExpenseItem[]>(initialExpenses);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Expense Form State
  const [newExpense, setNewExpense] = useState({
    title: "",
    category: "ค่าเช่าพื้นที่" as ExpenseItem["category"],
    amount: "",
    date: new Date().toISOString().split("T")[0],
    paymentMethod: "โอนเงิน / QR" as ExpenseItem["paymentMethod"],
    payee: "",
    status: "ชำระแล้ว" as ExpenseItem["status"],
    isRecurring: false,
    notes: "",
  });

  const categories: string[] = [
    "all",
    "ค่าเช่าพื้นที่",
    "ภาษีและธรรมเนียม",
    "เงินเดือน & ค่าจ้าง",
    "ค่าสาธารณูปโภค",
    "วัตถุดิบ & สินค้า",
    "ค่า GP เดลิเวอรี่",
    "การตลาด & โฆษณา",
  ];

  const paymentMethods: ExpenseItem["paymentMethod"][] = [
    "โอนเงิน / QR",
    "เงินสด",
    "บัตรเครดิต",
    "หักบัญชีอัตโนมัติ",
  ];

  // Filter Logic
  const filteredExpenses = expenses.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.payee.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Financial Metric Calculations
  const totalExpenseAmount = expenses.reduce((acc, curr) => acc + curr.amount, 0);
  const rentExpenseAmount = expenses
    .filter((e) => e.category === "ค่าเช่าพื้นที่")
    .reduce((acc, curr) => acc + curr.amount, 0);
  const taxExpenseAmount = expenses
    .filter((e) => e.category === "ภาษีและธรรมเนียม")
    .reduce((acc, curr) => acc + curr.amount, 0);
  const pendingExpenseAmount = expenses
    .filter((e) => e.status === "รอชำระ")
    .reduce((acc, curr) => acc + curr.amount, 0);

  // Submit New Expense
  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newExpense.title.trim() || !newExpense.amount) return;

    const created: ExpenseItem = {
      id: `EXP-${String(expenses.length + 1).padStart(3, "0")}`,
      title: newExpense.title.trim(),
      category: newExpense.category,
      amount: parseFloat(newExpense.amount) || 0,
      date: newExpense.date || new Date().toISOString().split("T")[0],
      paymentMethod: newExpense.paymentMethod,
      payee: newExpense.payee.trim() || "ไม่ระบุ",
      status: newExpense.status,
      isRecurring: newExpense.isRecurring,
      notes: newExpense.notes.trim(),
    };

    setExpenses([created, ...expenses]);
    setNewExpense({
      title: "",
      category: "ค่าเช่าพื้นที่",
      amount: "",
      date: new Date().toISOString().split("T")[0],
      paymentMethod: "โอนเงิน / QR",
      payee: "",
      status: "ชำระแล้ว",
      isRecurring: false,
      notes: "",
    });
    setIsAddModalOpen(false);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground">จัดการการเงิน & รายจ่าย (Finance & Expenses)</h2>
          <p className="text-sm text-muted-foreground mt-1">
            บันทึกและควบคุมค่าใช้จ่ายร้านชานม ค่าเช่าพื้นที่ ภาษี ค่าแรง และบิลค่าน้ำค่าไฟ
          </p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-primary hover:bg-[var(--color-pastel-red)] text-white px-5 py-2.5 rounded-2xl text-sm font-medium shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>+ บันทึกรายจ่าย / ภาษี / ค่าเช่า</span>
        </button>
      </div>

      {/* Floating Financial Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* 1. Total Expenses */}
        <div className="bg-card p-6 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-pastel-orange)]/15 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-muted-foreground">รายจ่ายรวมทั้งหมด</span>
            <div className="w-9 h-9 rounded-xl bg-[var(--color-pastel-orange)]/20 text-primary flex items-center justify-center">
              <Receipt className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-foreground">฿{totalExpenseAmount.toLocaleString()}</p>
          <div className="mt-3 flex items-center text-xs text-muted-foreground font-medium">
            <span>รวม {expenses.length} รายการในระบบ</span>
          </div>
        </div>

        {/* 2. Rent Expense */}
        <div className="bg-card p-6 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-pastel-blue)]/15 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-muted-foreground">ค่าเช่าพื้นที่ & ร้าน</span>
            <div className="w-9 h-9 rounded-xl bg-[var(--color-pastel-blue)]/20 text-[var(--color-pastel-blue)] flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-foreground">฿{rentExpenseAmount.toLocaleString()}</p>
          <div className="mt-3 flex items-center text-xs text-[var(--color-pastel-green)] font-semibold">
            <span>จ่ายแล้วประจำงวดเดือนนี้</span>
          </div>
        </div>

        {/* 3. Tax & Government Fees */}
        <div className="bg-card p-6 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-pastel-green)]/15 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-muted-foreground">ภาษี & ค่าธรรมเนียม</span>
            <div className="w-9 h-9 rounded-xl bg-[var(--color-pastel-green)]/20 text-[var(--color-pastel-green)] flex items-center justify-center">
              <Landmark className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-foreground">฿{taxExpenseAmount.toLocaleString()}</p>
          <div className="mt-3 flex items-center text-xs text-muted-foreground font-medium">
            <span>VAT 7%, ภาษีป้าย, หัก ณ ที่จ่าย</span>
          </div>
        </div>

        {/* 4. Pending / Upcoming Bills */}
        <div className="bg-card p-6 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-pastel-red)]/15 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-muted-foreground">รอชำระ / รอตัดรอบ</span>
            <div className="w-9 h-9 rounded-xl bg-[var(--color-pastel-red)]/20 text-destructive flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-destructive">฿{pendingExpenseAmount.toLocaleString()}</p>
          <div className="mt-3 flex items-center text-xs text-muted-foreground font-medium">
            <span>เช่น เงินเดือนพนักงานรอบสิ้นเดือน</span>
          </div>
        </div>
      </div>

      {/* Tax & Rent Quick Knowledge & Schedule Hub */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Tax Guide Card */}
        <div className="bg-gradient-to-br from-[var(--color-pastel-orange)]/10 via-background to-[var(--color-pastel-yellow)]/15 p-6 rounded-3xl border border-white/80 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-2xl bg-primary text-white flex items-center justify-center font-bold">
              <Percent className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-foreground text-base">ระบบภาษีร้านชานม (Tax Hub)</h3>
              <p className="text-xs text-muted-foreground">สรุปภาษีที่เกี่ยวข้องกับการทำธุรกิจร้านชานม</p>
            </div>
          </div>
          <div className="space-y-2.5 text-xs text-foreground/80 pt-1">
            <div className="flex items-start justify-between bg-white/70 dark:bg-card/70 p-3 rounded-2xl border border-border/40">
              <div>
                <p className="font-semibold text-foreground">ภาษีมูลค่าเพิ่ม (VAT 7% - ภ.พ.30)</p>
                <p className="text-muted-foreground text-[11px]">ยื่นภายในวันที่ 15 (หรือ 23 ออนไลน์) ของทุกเดือน</p>
              </div>
              <span className="text-[var(--color-pastel-green)] font-bold">ยื่นแล้ว</span>
            </div>
            <div className="flex items-start justify-between bg-white/70 dark:bg-card/70 p-3 rounded-2xl border border-border/40">
              <div>
                <p className="font-semibold text-foreground">ภาษีป้ายหน้าร้าน</p>
                <p className="text-muted-foreground text-[11px]">ชำระปีละ 1 ครั้ง ภายในเดือนมีนาคม</p>
              </div>
              <span className="text-[var(--color-pastel-green)] font-bold">เรียบร้อย</span>
            </div>
            <div className="flex items-start justify-between bg-white/70 dark:bg-card/70 p-3 rounded-2xl border border-border/40">
              <div>
                <p className="font-semibold text-foreground">ภาษีหัก ณ ที่จ่าย 3% (ภ.ง.ด.3 / 53)</p>
                <p className="text-muted-foreground text-[11px]">สำหรับค่าจ้างบริการ, ค่าซ่อมบำรุงอุปกรณ์ร้าน</p>
              </div>
              <span className="text-primary font-bold">ตามรอบบิล</span>
            </div>
          </div>
        </div>

        {/* AI Financial Strategy */}
        <div className="bg-gradient-to-br from-[var(--color-pastel-blue)]/10 via-background to-[var(--color-pastel-green)]/15 p-6 rounded-3xl border border-white/80 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[var(--color-pastel-blue)] to-[var(--color-pastel-green)] text-white flex items-center justify-center font-bold">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-foreground text-base">คำแนะนำด้านการเงิน (AI Financial Advisor)</h3>
                <p className="text-xs text-muted-foreground">ข้อเสนอแนะในการประหยัดต้นทุนและภาษี</p>
              </div>
            </div>
            <p className="text-sm text-foreground/80 leading-relaxed font-medium bg-white/60 dark:bg-card/60 p-4 rounded-2xl border border-border/40">
              "💡 <b>ทริคลดหย่อนภาษี:</b> อย่าลืมขอ <i>ใบกำกับภาษีเต็มรูป</i> จากการซื้อใบชา, นมสด และแก้วพลาสติก เพื่อนำมาใช้เป็น <b>ภาษีซื้อ</b> เครดิตหักลบกับภาษีขาย (VAT 7%) จะช่วยประหยัดเงินสดจ่ายภาษีได้กว่า <b>฿8,500/เดือน</b> ครับ"
            </p>
          </div>
          <div className="pt-3 flex items-center justify-between text-xs text-muted-foreground">
            <span>รอบจ่ายค่าเช่าถัดไป: <b>1 กรกฎาคม 2026</b></span>
            <span className="text-primary font-semibold">฿45,000</span>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-card p-4 rounded-3xl border shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="ค้นหาชื่อรายการ, ผู้รับเงิน, รหัสบิล..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-muted/40 border border-border/50 pl-10 pr-4 py-2 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          <Filter className="w-4 h-4 text-muted-foreground shrink-0 ml-1 hidden sm:block" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium shrink-0 transition-all duration-200 cursor-pointer ${
                selectedCategory === cat
                  ? "bg-primary text-white shadow-sm"
                  : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat === "all" ? "ทุกหมวดหมู่" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Expense Transactions Ledger Table */}
      <div className="bg-card rounded-3xl border shadow-sm overflow-hidden hover:shadow-md transition-shadow">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/30 border-b border-border/50 select-none">
              <tr>
                <th className="px-6 py-4 font-semibold">รหัส / วันที่</th>
                <th className="px-6 py-4 font-semibold">รายการรายจ่าย</th>
                <th className="px-6 py-4 font-semibold">หมวดหมู่</th>
                <th className="px-6 py-4 font-semibold">ผู้รับเงิน / หน่วยงาน</th>
                <th className="px-6 py-4 font-semibold">ช่องทางชำระ</th>
                <th className="px-6 py-4 font-semibold text-right">จำนวนเงิน</th>
                <th className="px-6 py-4 font-semibold text-center">สถานะ</th>
                <th className="px-6 py-4 font-semibold text-right">ลบ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {filteredExpenses.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-muted-foreground">
                    ไม่พบรายการรายจ่ายที่ค้นหา
                  </td>
                </tr>
              ) : (
                filteredExpenses.map((exp) => (
                  <tr key={exp.id} className="hover:bg-muted/20 transition-colors group">
                    <td className="px-6 py-4 font-medium text-foreground">
                      <div className="flex flex-col">
                        <span className="font-bold text-xs text-muted-foreground">{exp.id}</span>
                        <span className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                          <Calendar className="w-3 h-3" /> {exp.date}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-4 font-medium text-foreground">
                      <div className="flex items-center gap-2">
                        <span className="group-hover:text-primary transition-colors">{exp.title}</span>
                        {exp.isRecurring && (
                          <span className="inline-flex items-center gap-0.5 bg-primary/10 text-primary text-[10px] px-1.5 py-0.5 rounded-md font-semibold shrink-0" title="รายจ่ายประจำ">
                            <Repeat className="w-2.5 h-2.5" /> ประจำ
                          </span>
                        )}
                      </div>
                      {exp.notes && (
                        <p className="text-xs text-muted-foreground font-normal mt-0.5 truncate max-w-xs">
                          {exp.notes}
                        </p>
                      )}
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`px-2.5 py-1 rounded-xl text-xs font-medium inline-block ${
                          exp.category === "ค่าเช่าพื้นที่"
                            ? "bg-[var(--color-pastel-blue)]/15 text-[var(--color-pastel-blue)] font-semibold"
                            : exp.category === "ภาษีและธรรมเนียม"
                            ? "bg-[var(--color-pastel-green)]/15 text-[var(--color-pastel-green)] font-semibold"
                            : exp.category === "เงินเดือน & ค่าจ้าง"
                            ? "bg-[var(--color-pastel-orange)]/15 text-primary font-semibold"
                            : exp.category === "ค่าสาธารณูปโภค"
                            ? "bg-[var(--color-pastel-yellow)]/30 text-foreground font-semibold"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {exp.category}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-muted-foreground text-xs font-medium">
                      {exp.payee}
                    </td>

                    <td className="px-6 py-4 text-xs text-foreground">
                      <span className="flex items-center gap-1.5">
                        <CreditCard className="w-3.5 h-3.5 text-muted-foreground" />
                        {exp.paymentMethod}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-right font-extrabold text-foreground text-sm">
                      ฿{exp.amount.toLocaleString()}
                    </td>

                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                          exp.status === "ชำระแล้ว"
                            ? "bg-[var(--color-pastel-green)]/15 text-[var(--color-pastel-green)]"
                            : "bg-[var(--color-pastel-red)]/15 text-destructive"
                        }`}
                      >
                        {exp.status === "ชำระแล้ว" ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : (
                          <AlertCircle className="w-3 h-3" />
                        )}
                        {exp.status}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => handleDeleteExpense(exp.id)}
                        className="p-2 rounded-xl text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all cursor-pointer opacity-40 group-hover:opacity-100"
                        title="ลบรายการนี้"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Expense / Tax / Rent Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddModalOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-xs"
            />

            {/* Modal Dialog Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-lg bg-card border border-white/80 shadow-2xl rounded-3xl p-6 md:p-8 z-10 overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-border/60">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                    <Receipt className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">บันทึกรายจ่าย / ภาษี / ค่าเช่า</h3>
                    <p className="text-xs text-muted-foreground">บันทึกค่าใช้จ่ายเข้าสู่ระบบบัญชีร้านชานม</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsAddModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleAddExpense} className="space-y-4 pt-4">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5">
                    ชื่อรายการรายจ่าย <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="เช่น ค่าเช่าร้านเดือนนี้, ภาษีมูลค่าเพิ่ม ภ.พ.30, ภาษีป้าย, ค่าไฟ"
                    value={newExpense.title}
                    onChange={(e) => setNewExpense({ ...newExpense, title: e.target.value })}
                    className="w-full bg-muted/40 border border-border/60 px-4 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">หมวดหมู่รายจ่าย</label>
                    <select
                      value={newExpense.category}
                      onChange={(e) =>
                        setNewExpense({
                          ...newExpense,
                          category: e.target.value as ExpenseItem["category"],
                        })
                      }
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground cursor-pointer"
                    >
                      {categories
                        .filter((c) => c !== "all")
                        .map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      จำนวนเงิน (บาท) <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="number"
                      required
                      min="1"
                      step="any"
                      placeholder="เช่น 45000"
                      value={newExpense.amount}
                      onChange={(e) => setNewExpense({ ...newExpense, amount: e.target.value })}
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">วันที่ทำรายการ</label>
                    <input
                      type="date"
                      required
                      value={newExpense.date}
                      onChange={(e) => setNewExpense({ ...newExpense, date: e.target.value })}
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">ช่องทางชำระเงิน</label>
                    <select
                      value={newExpense.paymentMethod}
                      onChange={(e) =>
                        setNewExpense({
                          ...newExpense,
                          paymentMethod: e.target.value as ExpenseItem["paymentMethod"],
                        })
                      }
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground cursor-pointer"
                    >
                      {paymentMethods.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      ผู้รับเงิน / บริษัท / หน่วยงาน
                    </label>
                    <input
                      type="text"
                      placeholder="เช่น กรมสรรพากร, ผู้ให้เช่า, MEA"
                      value={newExpense.payee}
                      onChange={(e) => setNewExpense({ ...newExpense, payee: e.target.value })}
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">สถานะการชำระ</label>
                    <select
                      value={newExpense.status}
                      onChange={(e) =>
                        setNewExpense({
                          ...newExpense,
                          status: e.target.value as ExpenseItem["status"],
                        })
                      }
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground cursor-pointer"
                    >
                      <option value="ชำระแล้ว">ชำระแล้ว</option>
                      <option value="รอชำระ">รอชำระ</option>
                      <option value="ตั้งเวลาจ่าย">ตั้งเวลาจ่าย</option>
                    </select>
                  </div>
                </div>

                {/* Recurring Checkbox */}
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="isRecurring"
                    checked={newExpense.isRecurring}
                    onChange={(e) => setNewExpense({ ...newExpense, isRecurring: e.target.checked })}
                    className="w-4 h-4 rounded text-primary focus:ring-primary cursor-pointer"
                  />
                  <label htmlFor="isRecurring" className="text-xs font-medium text-foreground cursor-pointer">
                    บันทึกเป็นรายจ่ายประจำทุกเดือน (Recurring Monthly Expense)
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5">หมายเหตุเพิ่มเติม</label>
                  <input
                    type="text"
                    placeholder="เช่น เลขที่ใบกำกับภาษี, สัญญาเช่าปีที่ 1, รอบบิลเดือนมิถุนายน"
                    value={newExpense.notes}
                    onChange={(e) => setNewExpense({ ...newExpense, notes: e.target.value })}
                    className="w-full bg-muted/40 border border-border/60 px-3.5 py-2 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
                  />
                </div>

                {/* Actions */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-border/60 mt-4">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-5 py-2.5 rounded-2xl text-sm font-medium text-muted-foreground hover:bg-muted transition-colors cursor-pointer"
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-2xl text-sm font-medium bg-primary hover:bg-[var(--color-pastel-red)] text-white shadow-md hover:shadow-lg transition-all cursor-pointer"
                  >
                    บันทึกรายจ่าย
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
