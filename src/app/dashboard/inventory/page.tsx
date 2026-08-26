"use client";

import { useState, useEffect } from "react";
import { subscribeToInventory } from "@/lib/firebase-services";
import { doc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { InventoryItem } from "@/lib/mock-data";
import { AIInsightCard } from "@/components/ui/ai-insight-card";
import {
  AlertTriangle,
  CheckCircle,
  XCircle,
  Search,
  Filter,
  Plus,
  PackageCheck,
  AlertCircle,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  X,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type SortField = "id" | "name" | "category" | "stock" | "percentage" | "status" | null;
type SortOrder = "asc" | "desc";

export default function InventoryPage() {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortField, setSortField] = useState<SortField>("percentage");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Item Form State
  const [newItem, setNewItem] = useState({
    name: "",
    category: "วัตถุดิบหลัก",
    stock: "",
    maxStock: "",
    unit: "kg",
    minLevel: "",
  });

  const categories = ["all", "วัตถุดิบหลัก", "ท็อปปิ้ง", "น้ำเชื่อม", "นม/ครีม", "บรรจุภัณฑ์"];
  const unitOptions = ["kg", "กรัม", "ถุง", "ขวด", "กระป๋อง", "ใบ", "เส้น", "ลิตร"];

  useEffect(() => {
    const unsubscribe = subscribeToInventory((data) => {
      setInventory(data);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Sort Handler
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      if (sortOrder === "asc") {
        setSortOrder("desc");
      } else {
        // Toggle back to asc or reset
        setSortField(field);
        setSortOrder("asc");
      }
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  // Filter & Sort Logic
  const processedInventory = inventory
    .filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (!sortField) return 0;

      let comparison = 0;
      if (sortField === "percentage") {
        const pctA = a.maxStock > 0 ? a.stock / a.maxStock : 0;
        const pctB = b.maxStock > 0 ? b.stock / b.maxStock : 0;
        comparison = pctA - pctB;
      } else if (sortField === "stock") {
        comparison = a.stock - b.stock;
      } else if (sortField === "name") {
        comparison = a.name.localeCompare(b.name, "th");
      } else if (sortField === "id") {
        comparison = a.id.localeCompare(b.id);
      } else if (sortField === "category") {
        comparison = a.category.localeCompare(b.category, "th");
      } else if (sortField === "status") {
        const rank = { "Out of Stock": 0, "Low Stock": 1, "In Stock": 2 };
        comparison = (rank[a.status] || 0) - (rank[b.status] || 0);
      }

      return sortOrder === "asc" ? comparison : -comparison;
    });

  // Handle Add Item Submit
  const handleAddItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.name.trim()) return;

    const stockNum = parseFloat(newItem.stock) || 0;
    const maxStockNum = parseFloat(newItem.maxStock) || (stockNum > 0 ? stockNum * 1.5 : 10);
    const minLevelNum = parseFloat(newItem.minLevel) || 5;

    let status: "In Stock" | "Low Stock" | "Out of Stock" = "In Stock";
    if (stockNum === 0) {
      status = "Out of Stock";
    } else if (stockNum <= minLevelNum) {
      status = "Low Stock";
    }

    const nextId = `INV-${String(inventory.length + 1).padStart(3, "0")}`;

    const createdItem: InventoryItem = {
      id: nextId,
      name: newItem.name.trim(),
      category: newItem.category,
      stock: stockNum,
      maxStock: maxStockNum,
      unit: newItem.unit,
      minLevel: minLevelNum,
      status: status,
    };

    try {
      await setDoc(doc(db, "inventory", nextId), createdItem);
      
      setNewItem({
        name: "",
        category: "วัตถุดิบหลัก",
        stock: "",
        maxStock: "",
        unit: "kg",
        minLevel: "",
      });
      setIsAddModalOpen(false);
    } catch (error) {
      console.error("Error adding document: ", error);
      alert("Error adding item to inventory.");
    }
  };

  const lowStockCount = inventory.filter((i) => i.status === "Low Stock").length;
  const outOfStockCount = inventory.filter((i) => i.status === "Out of Stock").length;
  const inStockCount = inventory.filter((i) => i.status === "In Stock").length;

  const renderSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="w-3.5 h-3.5 opacity-30 group-hover:opacity-70 transition-opacity" />;
    }
    return sortOrder === "asc" ? (
      <ArrowUp className="w-3.5 h-3.5 text-primary font-bold animate-in fade-in zoom-in-75 duration-200" />
    ) : (
      <ArrowDown className="w-3.5 h-3.5 text-primary font-bold animate-in fade-in zoom-in-75 duration-200" />
    );
  };

  if (loading) {
    return <div className="p-8 text-center text-muted-foreground animate-pulse">กำลังโหลดข้อมูลคลังสินค้าจาก Firebase...</div>;
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6 relative">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground">จัดการสต๊อกวัตถุดิบ (Smart Inventory)</h2>
          <p className="text-sm text-muted-foreground mt-1">
            คลิกที่หัวตารางเพื่อเรียงลำดับข้อมูล เช่น กดที่ <b>หลอดแสดงระดับสต๊อก</b> เพื่อเรียง น้อย ➔ มาก
          </p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="bg-primary hover:bg-[var(--color-pastel-red)] text-white px-5 py-2.5 rounded-2xl text-sm font-medium shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>เพิ่มวัตถุดิบใหม่</span>
        </button>
      </div>

      {/* Summary Floating Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-card p-5 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[var(--color-pastel-green)]/15 text-[var(--color-pastel-green)] flex items-center justify-center font-bold">
            <PackageCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-medium">สต๊อกพร้อมใช้ (ปกติ)</p>
            <h4 className="text-2xl font-bold text-foreground">
              {inStockCount} <span className="text-xs font-normal text-muted-foreground">รายการ</span>
            </h4>
          </div>
        </div>

        <div className="bg-card p-5 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[var(--color-pastel-orange)]/15 text-[var(--color-pastel-orange)] flex items-center justify-center font-bold">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-medium">วัตถุดิบใกล้หมด (Low Stock)</p>
            <h4 className="text-2xl font-bold text-[var(--color-pastel-orange)]">
              {lowStockCount} <span className="text-xs font-normal text-muted-foreground">รายการ</span>
            </h4>
          </div>
        </div>

        <div className="bg-card p-5 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[var(--color-pastel-red)]/15 text-[var(--color-pastel-red)] flex items-center justify-center font-bold">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-medium">หมดสต๊อก (Out of Stock)</p>
            <h4 className="text-2xl font-bold text-[var(--color-pastel-red)]">
              {outOfStockCount} <span className="text-xs font-normal text-muted-foreground">รายการ</span>
            </h4>
          </div>
        </div>
      </div>

      {/* Real-time AI Inventory Risk & Reorder Insight */}
      <AIInsightCard
        title="วิเคราะห์ความเสี่ยงสต๊อก & แนะนำการสั่งซื้อโดย CEOS AI"
        context="การบริหารสต๊อกวัตถุดิบร้านชานมไข่มุก"
        summaryData={{
          totalItems: inventory.length,
          inStockCount,
          lowStockCount,
          outOfStockCount,
          criticalLowItems: inventory
            .filter((i) => i.status === "Low Stock" || i.status === "Out of Stock")
            .map((i) => `${i.name} (เหลือ ${i.stock} ${i.unit})`)
            .slice(0, 4),
        }}
        defaultInsight={`ตรวจพบวัตถุดิบใกล้หมด ${lowStockCount} รายการ และหมดสต๊อก ${outOfStockCount} รายการ แนะนำให้รีบออก PO สั่งซื้อวัตถุดิบหลักและท็อปปิ้งที่มีสต๊อกต่ำกว่าเกณฑ์ทันที เพื่อไม่ให้กระทบต่อยอดขายช่วงพีคครับ`}
      />

      {/* Filter and Search Bar */}
      <div className="bg-card p-4 rounded-3xl border shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="ค้นหาชื่อ หรือรหัสวัตถุดิบ..."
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
              {cat === "all" ? "ทั้งหมด" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Inventory Table with Interactive Sorting Headers & Tube/Bar Indicators */}
      <div className="bg-card rounded-3xl border shadow-sm overflow-hidden hover:shadow-md transition-shadow">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/30 border-b border-border/50 select-none">
              <tr>
                {/* รหัส Column */}
                <th
                  onClick={() => handleSort("id")}
                  className="px-6 py-4 font-semibold cursor-pointer hover:text-foreground transition-colors group"
                >
                  <div className="flex items-center gap-1.5">
                    <span>รหัส</span>
                    {renderSortIcon("id")}
                  </div>
                </th>

                {/* ชื่อวัตถุดิบ Column */}
                <th
                  onClick={() => handleSort("name")}
                  className="px-6 py-4 font-semibold cursor-pointer hover:text-foreground transition-colors group"
                >
                  <div className="flex items-center gap-1.5">
                    <span>ชื่อวัตถุดิบ</span>
                    {renderSortIcon("name")}
                  </div>
                </th>

                {/* หมวดหมู่ Column */}
                <th
                  onClick={() => handleSort("category")}
                  className="px-6 py-4 font-semibold cursor-pointer hover:text-foreground transition-colors group"
                >
                  <div className="flex items-center gap-1.5">
                    <span>หมวดหมู่</span>
                    {renderSortIcon("category")}
                  </div>
                </th>

                {/* คงเหลือ / ความจุสูงสุด Column */}
                <th
                  onClick={() => handleSort("stock")}
                  className="px-6 py-4 font-semibold text-center cursor-pointer hover:text-foreground transition-colors group"
                >
                  <div className="flex items-center justify-center gap-1.5">
                    <span>คงเหลือ / ความจุสูงสุด</span>
                    {renderSortIcon("stock")}
                  </div>
                </th>

                {/* หลอดแสดงระดับสต๊อก Column (SORTABLE) */}
                <th
                  onClick={() => handleSort("percentage")}
                  className="px-6 py-4 font-semibold min-w-[240px] cursor-pointer hover:text-foreground transition-colors group bg-primary/5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="text-primary font-bold">หลอดแสดงระดับสต๊อก</span>
                      {renderSortIcon("percentage")}
                    </div>
                    <span className="text-[10px] lowercase text-muted-foreground font-normal bg-white/60 dark:bg-card px-2 py-0.5 rounded-full border border-border/40">
                      {sortField === "percentage"
                        ? sortOrder === "asc"
                          ? "น้อย ➔ มาก"
                          : "มาก ➔ น้อย"
                        : "คลิกเพื่อเรียง"}
                    </span>
                  </div>
                </th>

                {/* สถานะ Column */}
                <th
                  onClick={() => handleSort("status")}
                  className="px-6 py-4 font-semibold text-right cursor-pointer hover:text-foreground transition-colors group"
                >
                  <div className="flex items-center justify-end gap-1.5">
                    <span>สถานะ</span>
                    {renderSortIcon("status")}
                  </div>
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border/50">
              {processedInventory.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                    ไม่พบรายการวัตถุดิบที่ค้นหา
                  </td>
                </tr>
              ) : (
                processedInventory.map((item) => {
                  const percentage = Math.min(100, Math.round((item.stock / item.maxStock) * 100));

                  let barColor = "bg-[var(--color-pastel-green)]";
                  let badgeBg = "bg-[var(--color-pastel-green)]/15 text-[var(--color-pastel-green)]";
                  let statusLabel = "ปกติ (พร้อมใช้)";
                  let statusIcon = CheckCircle;

                  if (item.stock === 0) {
                    barColor = "bg-[var(--color-pastel-red)]";
                    badgeBg = "bg-[var(--color-pastel-red)]/15 text-[var(--color-pastel-red)]";
                    statusLabel = "หมดสต๊อก";
                    statusIcon = XCircle;
                  } else if (item.stock <= item.minLevel) {
                    barColor = "bg-[var(--color-pastel-orange)]";
                    badgeBg = "bg-[var(--color-pastel-orange)]/15 text-[var(--color-pastel-orange)]";
                    statusLabel = "ใกล้หมด (ต้องสั่ง)";
                    statusIcon = AlertTriangle;
                  }

                  const StatusIconComponent = statusIcon;

                  return (
                    <tr key={item.id} className="hover:bg-muted/20 transition-colors group">
                      <td className="px-6 py-4 font-semibold text-muted-foreground">{item.id}</td>
                      <td className="px-6 py-4 font-medium text-foreground">
                        <div className="flex flex-col">
                          <span className="group-hover:text-primary transition-colors">{item.name}</span>
                          <span className="text-xs text-muted-foreground font-normal">
                            จุดสั่งซื้อขั้นต่ำ: {item.minLevel} {item.unit}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="bg-muted px-2.5 py-1 rounded-xl text-xs font-medium text-muted-foreground">
                          {item.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center font-semibold text-foreground">
                        <span>{item.stock.toLocaleString()}</span>
                        <span className="text-muted-foreground font-normal text-xs">
                          {" "}
                          / {item.maxStock.toLocaleString()} {item.unit}
                        </span>
                      </td>
                      <td className="px-6 py-4 bg-primary/[0.02]">
                        {/* Tube/Bar visual stock level indicator */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs font-medium">
                            <span className="text-foreground font-semibold">{percentage}%</span>
                            {item.stock <= item.minLevel && item.stock > 0 && (
                              <span className="text-[var(--color-pastel-orange)] text-[11px] font-bold animate-pulse">
                                เตือน: ต่ำกว่าเกณฑ์
                              </span>
                            )}
                          </div>
                          <div className="w-full bg-muted/60 rounded-full h-3.5 p-0.5 overflow-hidden border border-border/40 shadow-inner">
                            <div
                              className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${badgeBg}`}
                        >
                          <StatusIconComponent className="w-3.5 h-3.5 shrink-0" />
                          {statusLabel}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add New Inventory Modal Dialog */}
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

            {/* Modal Content Card */}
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
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground">เพิ่มวัตถุดิบร้านชานม</h3>
                    <p className="text-xs text-muted-foreground">บันทึกข้อมูลวัตถุดิบใหม่เข้าสู่ระบบสต๊อกอัจฉริยะ</p>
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
              <form onSubmit={handleAddItem} className="space-y-4 pt-4">
                <div>
                  <label className="block text-xs font-semibold text-foreground mb-1.5">
                    ชื่อวัตถุดิบ <span className="text-destructive">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="เช่น ชาอู่หลงคั่วหอม, ผงเผือกไต้หวัน, ไข่มุกสีทอง"
                    value={newItem.name}
                    onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                    className="w-full bg-muted/40 border border-border/60 px-4 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">หมวดหมู่</label>
                    <select
                      value={newItem.category}
                      onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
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
                    <label className="block text-xs font-semibold text-foreground mb-1.5">หน่วยนับ</label>
                    <select
                      value={newItem.unit}
                      onChange={(e) => setNewItem({ ...newItem, unit: e.target.value })}
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
                    >
                      {unitOptions.map((u) => (
                        <option key={u} value={u}>
                          {u}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">
                      จำนวนคงเหลือ <span className="text-destructive">*</span>
                    </label>
                    <input
                      type="number"
                      required
                      min="0"
                      step="any"
                      placeholder="เช่น 10"
                      value={newItem.stock}
                      onChange={(e) => setNewItem({ ...newItem, stock: e.target.value })}
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">ความจุสูงสุด</label>
                    <input
                      type="number"
                      min="1"
                      step="any"
                      placeholder="เช่น 20"
                      value={newItem.maxStock}
                      onChange={(e) => setNewItem({ ...newItem, maxStock: e.target.value })}
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-foreground mb-1.5">จุดเตือนขั้นต่ำ</label>
                    <input
                      type="number"
                      min="0"
                      step="any"
                      placeholder="เช่น 4"
                      value={newItem.minLevel}
                      onChange={(e) => setNewItem({ ...newItem, minLevel: e.target.value })}
                      className="w-full bg-muted/40 border border-border/60 px-3.5 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
                    />
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-border/60 mt-6">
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
                    บันทึกวัตถุดิบ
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
