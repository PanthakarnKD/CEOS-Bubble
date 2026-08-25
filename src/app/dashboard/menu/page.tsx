"use client";

import { useState } from "react";
import { initialProductList, ProductItem } from "@/lib/mock-data";
import {
  Search,
  Plus,
  Coffee,
  X,
  Edit3,
  Trash2,
  AlertCircle,
  Tag,
  CheckCircle2,
  XCircle,
  Coins,
  Star
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function MenuManagementPage() {
  const [products, setProducts] = useState<ProductItem[]>(initialProductList);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    category: "milktea" as ProductItem["category"],
    price: "",
    cost: "",
    status: "พร้อมขาย" as ProductItem["status"],
    isSignature: false,
  });

  const categories = [
    { id: "all", name: "ทั้งหมด" },
    { id: "milktea", name: "ชานม" },
    { id: "greentea", name: "ชาเขียว/ผลไม้" },
    { id: "freshmilk", name: "นมสด/โกโก้" },
    { id: "special", name: "เมนูพิเศษ" },
  ];

  // Filter logic
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const totalProducts = products.length;
  const outOfStockCount = products.filter((p) => p.status === "สินค้าหมด").length;

  const handleOpenModal = (product?: ProductItem) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        category: product.category,
        price: product.price.toString(),
        cost: product.cost.toString(),
        status: product.status,
        isSignature: product.isSignature,
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: "",
        category: "milktea",
        price: "",
        cost: "",
        status: "พร้อมขาย",
        isSignature: false,
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.cost) return;

    const colors = [
      "from-orange-300 to-amber-500",
      "from-emerald-300 to-teal-500",
      "from-blue-300 to-indigo-500",
      "from-purple-300 to-pink-500",
      "from-rose-300 to-red-500",
    ];

    if (editingProduct) {
      // Edit
      setProducts(
        products.map((p) =>
          p.id === editingProduct.id
            ? {
                ...p,
                name: formData.name,
                category: formData.category,
                price: parseFloat(formData.price),
                cost: parseFloat(formData.cost),
                status: formData.status,
                isSignature: formData.isSignature,
              }
            : p
        )
      );
    } else {
      // Add
      const newId = `PRD-${String(products.length + 1).padStart(3, "0")}`;
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      const newProduct: ProductItem = {
        id: newId,
        name: formData.name,
        category: formData.category,
        price: parseFloat(formData.price),
        cost: parseFloat(formData.cost),
        status: formData.status,
        imageColor: randomColor,
        isSignature: formData.isSignature,
      };
      setProducts([...products, newProduct]);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("คุณแน่ใจหรือไม่ว่าต้องการลบเมนูนี้?")) {
      setProducts(products.filter((p) => p.id !== id));
    }
  };

  const getCategoryLabel = (cat: string) => {
    switch (cat) {
      case "milktea": return "ชานม";
      case "greentea": return "ชาเขียว/ผลไม้";
      case "freshmilk": return "นมสด/โกโก้";
      case "special": return "เมนูพิเศษ";
      default: return cat;
    }
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Coffee className="w-8 h-8 text-primary" />
            จัดการเมนูและสินค้า (Menu & Products)
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            เพิ่ม ลบ แก้ไข ข้อมูลเครื่องดื่มและกำหนดราคาสินค้าหน้าร้าน
          </p>
        </div>

        <button
          onClick={() => handleOpenModal()}
          className="bg-primary hover:bg-primary/90 text-primary-foreground px-5 py-2.5 rounded-2xl text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2"
        >
          <Plus className="w-4 h-4" />
          <span>เพิ่มเมนูใหม่</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <div className="bg-card p-5 rounded-3xl border border-border shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
            <Coffee className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground font-medium">เมนูทั้งหมด</p>
            <p className="text-2xl font-bold">{totalProducts} <span className="text-sm font-normal text-muted-foreground">รายการ</span></p>
          </div>
        </div>
        
        <div className="bg-card p-5 rounded-3xl border border-border shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-500">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground font-medium">พร้อมขาย</p>
            <p className="text-2xl font-bold">{totalProducts - outOfStockCount} <span className="text-sm font-normal text-muted-foreground">รายการ</span></p>
          </div>
        </div>

        <div className="bg-card p-5 rounded-3xl border border-border shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-destructive/10 flex items-center justify-center text-destructive">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground font-medium">สินค้าหมด</p>
            <p className="text-2xl font-bold">{outOfStockCount} <span className="text-sm font-normal text-muted-foreground">รายการ</span></p>
          </div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-card p-2 pr-4 rounded-3xl border border-border shadow-sm">
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1 p-1 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-2xl text-sm font-medium transition-all ${
                selectedCategory === cat.id
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="ค้นหาชื่อเมนู, รหัส..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-muted/50 border-none rounded-2xl pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
          />
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        <AnimatePresence>
          {filteredProducts.map((product) => {
            const profit = product.price - product.cost;
            const profitMargin = ((profit / product.price) * 100).toFixed(0);

            return (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                key={product.id}
                className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col"
              >
                {/* Image Placeholder */}
                <div className={`h-40 w-full bg-gradient-to-br ${product.imageColor} relative p-4 flex flex-col justify-between`}>
                  <div className="flex justify-between items-start">
                    <span className="bg-black/20 backdrop-blur-md text-white text-xs font-mono px-2 py-1 rounded-lg">
                      {product.id}
                    </span>
                    {product.isSignature && (
                      <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                        <Star className="w-3 h-3 fill-current" /> ซิกเนเจอร์
                      </span>
                    )}
                  </div>
                  
                  {/* Status Badge overlay */}
                  {product.status === "สินค้าหมด" && (
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center">
                      <span className="bg-destructive text-destructive-foreground font-bold px-4 py-1.5 rounded-full text-sm shadow-lg flex items-center gap-2">
                        <XCircle className="w-4 h-4" /> สินค้าหมด
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col">
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                        {getCategoryLabel(product.category)}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg text-foreground line-clamp-1">{product.name}</h3>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-4 mt-auto">
                    <div className="bg-muted/50 p-3 rounded-2xl">
                      <p className="text-[10px] text-muted-foreground font-medium mb-1">ราคาขาย</p>
                      <p className="font-bold text-foreground">฿{product.price}</p>
                    </div>
                    <div className="bg-muted/50 p-3 rounded-2xl">
                      <p className="text-[10px] text-muted-foreground font-medium mb-1">ต้นทุน (COGS)</p>
                      <p className="font-bold text-muted-foreground">฿{product.cost}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-border pt-4 mt-2">
                    <div className="flex items-center gap-1.5 text-sm">
                      <Coins className="w-4 h-4 text-green-500" />
                      <span className="font-semibold text-green-600 dark:text-green-400">กำไร ฿{profit}</span>
                      <span className="text-xs text-muted-foreground">({profitMargin}%)</span>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOpenModal(product)}
                        className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-xl transition-colors"
                        title="แก้ไข"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-xl transition-colors"
                        title="ลบ"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-20 bg-card rounded-3xl border border-dashed border-border">
          <Coffee className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-muted-foreground">ไม่พบรายการสินค้าที่ค้นหา</p>
        </div>
      )}

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-card w-full max-w-md rounded-3xl shadow-2xl relative z-10 overflow-hidden border border-border"
            >
              <div className="p-6 border-b border-border flex items-center justify-between">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  {editingProduct ? <Edit3 className="w-5 h-5 text-primary" /> : <Plus className="w-5 h-5 text-primary" />}
                  {editingProduct ? "แก้ไขเมนูสินค้า" : "เพิ่มเมนูใหม่"}
                </h3>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-muted rounded-full transition-colors text-muted-foreground"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSave} className="p-6 space-y-4">
                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-foreground">ชื่อเมนู <span className="text-destructive">*</span></label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-muted border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary transition-colors"
                    placeholder="เช่น ชาไทยพรีเมียม"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-foreground">หมวดหมู่</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full bg-muted border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary transition-colors appearance-none"
                  >
                    <option value="milktea">ชานม (Milk Tea)</option>
                    <option value="greentea">ชาเขียว/ผลไม้ (Green & Fruit Tea)</option>
                    <option value="freshmilk">นมสด/โกโก้ (Fresh Milk)</option>
                    <option value="special">เมนูพิเศษ (Signature/Special)</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-foreground">ราคาขาย (฿) <span className="text-destructive">*</span></label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      className="w-full bg-muted border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary transition-colors"
                      placeholder="0"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-sm font-semibold text-foreground">ต้นทุน (฿) <span className="text-destructive">*</span></label>
                    <input
                      type="number"
                      required
                      min="0"
                      value={formData.cost}
                      onChange={(e) => setFormData({ ...formData, cost: e.target.value })}
                      className="w-full bg-muted border border-border rounded-xl px-4 py-2.5 text-sm outline-none focus:border-primary transition-colors"
                      placeholder="0"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-sm font-semibold text-foreground">สถานะสินค้า</label>
                  <div className="flex gap-3">
                    <label className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border cursor-pointer transition-all ${
                      formData.status === "พร้อมขาย" ? "bg-primary/10 border-primary text-primary" : "bg-muted border-border text-muted-foreground hover:bg-muted/80"
                    }`}>
                      <input
                        type="radio"
                        className="sr-only"
                        checked={formData.status === "พร้อมขาย"}
                        onChange={() => setFormData({ ...formData, status: "พร้อมขาย" })}
                      />
                      <CheckCircle2 className="w-4 h-4" /> พร้อมขาย
                    </label>
                    <label className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-xl border cursor-pointer transition-all ${
                      formData.status === "สินค้าหมด" ? "bg-destructive/10 border-destructive text-destructive" : "bg-muted border-border text-muted-foreground hover:bg-muted/80"
                    }`}>
                      <input
                        type="radio"
                        className="sr-only"
                        checked={formData.status === "สินค้าหมด"}
                        onChange={() => setFormData({ ...formData, status: "สินค้าหมด" })}
                      />
                      <XCircle className="w-4 h-4" /> สินค้าหมด
                    </label>
                  </div>
                </div>

                <div className="pt-2">
                  <label className="flex items-center gap-3 p-3 bg-muted/50 rounded-xl cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.isSignature}
                      onChange={(e) => setFormData({ ...formData, isSignature: e.target.checked })}
                      className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <div>
                      <p className="text-sm font-semibold text-foreground flex items-center gap-1.5">
                        <Star className="w-4 h-4 text-yellow-500" /> เมนูแนะนำ (Signature)
                      </p>
                      <p className="text-xs text-muted-foreground">ติดป้ายเมนูแนะนำในหน้ารายการ</p>
                    </div>
                  </label>
                </div>

                <div className="pt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-4 py-3 rounded-xl text-sm font-semibold bg-muted text-foreground hover:bg-muted/80 transition-colors"
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-4 py-3 rounded-xl text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors shadow-md"
                  >
                    บันทึกข้อมูล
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
