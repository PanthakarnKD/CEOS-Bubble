"use client";

import { useState, useEffect } from "react";
import { ProductItem, sweetnessPreferences, initialProductList } from "@/lib/mock-data";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, addDoc, serverTimestamp } from "firebase/firestore";
import { useAuth } from "@/lib/auth-context";
import {
  ShoppingBag,
  Coffee,
  Plus,
  Minus,
  Trash2,
  X,
  CreditCard,
  Banknote,
  QrCode,
  CheckCircle2,
  Star,
  Search
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface CartItem {
  cartId: string;
  product: ProductItem;
  sweetness: number;
  sweetnessLabel: string;
  quantity: number;
  price: number;
}

export default function POSPage() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [products, setProducts] = useState<ProductItem[]>([]);
  
  // Modals state
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<"cash" | "qr" | "card">("cash");
  const [receivedAmount, setReceivedAmount] = useState<string>("");

  useEffect(() => {
    if (user?.isDemo) {
      setProducts(initialProductList);
      return;
    }

    const unsubscribe = onSnapshot(collection(db, "products"), (snapshot) => {
      const prods: ProductItem[] = [];
      snapshot.forEach((doc) => {
        prods.push({ id: doc.id, ...doc.data() } as ProductItem);
      });
      setProducts(prods);
    });
    return () => unsubscribe();
  }, [user]);

  const categories = [
    { id: "all", name: "ทั้งหมด" },
    { id: "milktea", name: "ชานม" },
    { id: "greentea", name: "ชาเขียว/ผลไม้" },
    { id: "freshmilk", name: "นมสด/โกโก้" },
    { id: "special", name: "เมนูพิเศษ" },
  ];

  // Filter products
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Cart Calculations
  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.07;
  const total = subtotal + tax;

  // Handlers
  const handleProductClick = (product: ProductItem) => {
    if (product.status === "สินค้าหมด") return;
    // Open sweetness modal
    setSelectedProduct(product);
  };

  const handleAddToCart = (sweetnessVal: number, sweetnessLabel: string) => {
    if (!selectedProduct) return;
    
    // Check if same item + same sweetness exists
    const existingItemIndex = cart.findIndex(
      (item) => item.product.id === selectedProduct.id && item.sweetness === sweetnessVal
    );

    if (existingItemIndex >= 0) {
      const newCart = [...cart];
      newCart[existingItemIndex].quantity += 1;
      setCart(newCart);
    } else {
      setCart([
        ...cart,
        {
          cartId: `${selectedProduct.id}-${sweetnessVal}-${Date.now()}`,
          product: selectedProduct,
          sweetness: sweetnessVal,
          sweetnessLabel,
          quantity: 1,
          price: selectedProduct.price,
        }
      ]);
    }
    
    setSelectedProduct(null);
  };

  const updateQuantity = (cartId: string, delta: number) => {
    setCart(cart.map(item => {
      if (item.cartId === cartId) {
        const newQ = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQ };
      }
      return item;
    }));
  };

  const removeFromCart = (cartId: string) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (!user?.isDemo) {
        await addDoc(collection(db, "orders"), {
          items: cart,
          subtotal,
          tax,
          total,
          paymentMethod,
          receivedAmount: paymentMethod === "cash" ? parseFloat(receivedAmount) : total,
          change: paymentMethod === "cash" ? parseFloat(receivedAmount) - total : 0,
          timestamp: serverTimestamp(),
          cashierId: user?.id || "unknown",
          cashierName: user?.name || "Unknown",
          status: "completed"
        });
      }

      setIsPaymentModalOpen(false);
      setIsSuccessModalOpen(true);
      
      // Reset after 3 seconds
      setTimeout(() => {
        setIsSuccessModalOpen(false);
        setCart([]);
        setReceivedAmount("");
      }, 3000);
    } catch (error) {
      console.error("Error saving order: ", error);
      alert("เกิดข้อผิดพลาดในการบันทึกออเดอร์");
    }
  };

  return (
    <div className="flex h-[calc(100vh-6rem)] -m-6 md:-m-8">
      {/* LEFT PANEL: Menu Selection (70%) */}
      <div className="flex-1 flex flex-col bg-muted/20 border-r border-border overflow-hidden relative">
        {/* Top Bar inside left panel */}
        <div className="p-5 border-b border-border bg-card/60 backdrop-blur-md z-10 sticky top-0 flex flex-col md:flex-row gap-4 justify-between items-center">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-card border border-border text-muted-foreground hover:bg-muted"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="ค้นหาเมนู..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-card border border-border rounded-xl pl-9 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            />
          </div>
        </div>

        {/* Menu Grid */}
        <div className="flex-1 overflow-y-auto p-5">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredProducts.map((product) => {
              const isOut = product.status === "สินค้าหมด";
              return (
                <motion.button
                  whileHover={!isOut ? { scale: 1.02, y: -2 } : {}}
                  whileTap={!isOut ? { scale: 0.98 } : {}}
                  key={product.id}
                  onClick={() => handleProductClick(product)}
                  disabled={isOut}
                  className={`relative flex flex-col text-left bg-card rounded-2xl overflow-hidden border border-border shadow-sm transition-all ${
                    isOut ? "opacity-60 cursor-not-allowed grayscale" : "cursor-pointer hover:shadow-md hover:border-primary/30"
                  }`}
                >
                  <div className={`h-28 w-full bg-gradient-to-br ${product.imageColor} flex items-center justify-center relative`}>
                    {product.isSignature && !isOut && (
                      <div className="absolute top-2 left-2 bg-yellow-400 text-yellow-900 text-[10px] font-bold px-2 py-0.5 rounded-md flex items-center gap-1 shadow-sm">
                        <Star className="w-3 h-3 fill-current" /> แนะนำ
                      </div>
                    )}
                    {isOut && (
                      <div className="absolute inset-0 bg-black/50 backdrop-blur-[1px] flex items-center justify-center">
                        <span className="bg-destructive text-white text-xs font-bold px-3 py-1 rounded-full">สินค้าหมด</span>
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <p className="font-bold text-sm text-foreground line-clamp-2 leading-tight mb-1 h-8">{product.name}</p>
                    <p className="text-primary font-bold text-sm">฿{product.price}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
          
          {filteredProducts.length === 0 && (
            <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
              <Coffee className="w-12 h-12 mb-3 opacity-20" />
              <p>ไม่พบเมนูที่ค้นหา</p>
            </div>
          )}
        </div>
      </div>

      {/* RIGHT PANEL: Cart (30%) */}
      <div className="w-full max-w-sm bg-card flex flex-col border-l border-border z-20 shadow-2xl relative">
        <div className="p-5 border-b border-border flex items-center gap-3 bg-muted/10">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-bold text-lg leading-tight">ตะกร้าสินค้า</h2>
            <p className="text-xs text-muted-foreground">ออเดอร์ปัจจุบัน</p>
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-muted/5">
          <AnimatePresence>
            {cart.length === 0 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center justify-center h-40 text-muted-foreground/50">
                <p className="text-sm">ยังไม่มีสินค้าในตะกร้า</p>
              </motion.div>
            )}
            
            {cart.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20, scale: 0.9 }}
                key={item.cartId}
                className="bg-background border border-border p-3 rounded-2xl flex gap-3 shadow-sm group"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.product.imageColor} shrink-0`} />
                
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-bold text-sm leading-tight text-foreground">{item.product.name}</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5 px-1.5 py-0.5 bg-muted rounded-md inline-block">
                        หวาน: {item.sweetnessLabel}
                      </p>
                    </div>
                    <button onClick={() => removeFromCart(item.cartId)} className="text-muted-foreground hover:text-destructive p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between mt-2">
                    <p className="font-bold text-sm text-primary">฿{item.price * item.quantity}</p>
                    
                    <div className="flex items-center gap-2 bg-muted rounded-lg p-0.5">
                      <button onClick={() => updateQuantity(item.cartId, -1)} className="w-6 h-6 flex items-center justify-center bg-card rounded-md shadow-sm text-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold w-4 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.cartId, 1)} className="w-6 h-6 flex items-center justify-center bg-card rounded-md shadow-sm text-foreground hover:bg-primary hover:text-primary-foreground transition-colors">
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary & Checkout */}
        <div className="p-5 border-t border-border bg-card">
          <div className="space-y-2 mb-4 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>ยอดรวม (Subtotal)</span>
              <span>฿{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>ภาษี (VAT 7%)</span>
              <span>฿{tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-lg pt-2 border-t border-border border-dashed text-foreground">
              <span>ยอดชำระสุทธิ</span>
              <span className="text-primary">฿{total.toFixed(2)}</span>
            </div>
          </div>
          
          <div className="flex gap-2">
            <button 
              onClick={() => {
                if(confirm("ล้างตะกร้าทั้งหมดหรือไม่?")) setCart([]);
              }}
              disabled={cart.length === 0}
              className="px-4 py-3 bg-muted text-foreground rounded-xl font-bold hover:bg-destructive hover:text-destructive-foreground transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              ล้าง
            </button>
            <button
              onClick={() => setIsPaymentModalOpen(true)}
              disabled={cart.length === 0}
              className="flex-1 bg-primary text-primary-foreground py-3 rounded-xl font-bold text-lg shadow-lg shadow-primary/25 hover:-translate-y-1 hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              ชำระเงิน
            </button>
          </div>
        </div>
      </div>

      {/* SWEETNESS MODAL */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setSelectedProduct(null)} />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="bg-card w-full max-w-md rounded-3xl shadow-2xl relative z-10 overflow-hidden border border-border">
              <div className={`h-24 w-full bg-gradient-to-br ${selectedProduct.imageColor} relative`}>
                <button onClick={() => setSelectedProduct(null)} className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors backdrop-blur-md">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 text-center -mt-8 relative">
                <div className="w-16 h-16 bg-card rounded-2xl mx-auto shadow-lg flex items-center justify-center border border-border mb-3">
                  <Coffee className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">{selectedProduct.name}</h3>
                <p className="text-sm text-muted-foreground mb-6">กรุณาเลือกระดับความหวาน</p>
                
                <div className="grid grid-cols-1 gap-2">
                  {sweetnessPreferences.map((sweet) => {
                    // Re-order mapping based on user pref
                    return (
                      <button
                        key={sweet.name}
                        onClick={() => handleAddToCart(sweet.value, sweet.name)}
                        className="w-full p-4 rounded-2xl border border-border bg-muted/30 hover:bg-primary/10 hover:border-primary/50 hover:text-primary transition-all text-left flex justify-between items-center group font-medium"
                      >
                        <span>{sweet.name}</span>
                        <Plus className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    )
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PAYMENT MODAL */}
      <AnimatePresence>
        {isPaymentModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsPaymentModalOpen(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 20 }} className="bg-card w-full max-w-lg rounded-3xl shadow-2xl relative z-10 overflow-hidden border border-border flex flex-col">
              
              <div className="p-5 border-b border-border flex items-center justify-between bg-muted/20">
                <h3 className="text-xl font-bold flex items-center gap-2 text-foreground">
                  รับชำระเงิน
                </h3>
                <button onClick={() => setIsPaymentModalOpen(false)} className="p-2 hover:bg-muted rounded-full transition-colors">
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>

              <div className="p-6 flex-1 flex flex-col md:flex-row gap-6">
                {/* Method Selection */}
                <div className="flex-1 space-y-3">
                  <p className="text-sm font-semibold text-muted-foreground">วิธีชำระเงิน</p>
                  <button onClick={() => setPaymentMethod("cash")} className={`w-full p-4 rounded-2xl border-2 flex items-center gap-3 transition-all ${paymentMethod === "cash" ? "border-primary bg-primary/5 text-primary" : "border-border bg-card hover:bg-muted text-foreground"}`}>
                    <Banknote className="w-6 h-6" />
                    <span className="font-bold">เงินสด (Cash)</span>
                  </button>
                  <button onClick={() => setPaymentMethod("qr")} className={`w-full p-4 rounded-2xl border-2 flex items-center gap-3 transition-all ${paymentMethod === "qr" ? "border-primary bg-primary/5 text-primary" : "border-border bg-card hover:bg-muted text-foreground"}`}>
                    <QrCode className="w-6 h-6" />
                    <span className="font-bold">สแกน QR / PromptPay</span>
                  </button>
                  <button onClick={() => setPaymentMethod("card")} className={`w-full p-4 rounded-2xl border-2 flex items-center gap-3 transition-all ${paymentMethod === "card" ? "border-primary bg-primary/5 text-primary" : "border-border bg-card hover:bg-muted text-foreground"}`}>
                    <CreditCard className="w-6 h-6" />
                    <span className="font-bold">บัตรเครดิต (Credit Card)</span>
                  </button>
                </div>

                {/* Amount Details */}
                <div className="flex-1 flex flex-col">
                  <div className="bg-primary/10 rounded-2xl p-5 mb-4 text-center border border-primary/20">
                    <p className="text-sm text-primary font-semibold mb-1">ยอดชำระสุทธิ</p>
                    <p className="text-4xl font-black text-primary">฿{total.toFixed(2)}</p>
                  </div>
                  
                  {paymentMethod === "cash" && (
                    <div className="space-y-3 mb-6">
                      <label className="text-sm font-semibold text-foreground">รับเงินสดมา (บาท)</label>
                      <input 
                        type="number" 
                        value={receivedAmount}
                        onChange={(e) => setReceivedAmount(e.target.value)}
                        className="w-full bg-muted border border-border rounded-xl px-4 py-3 text-lg font-bold text-center focus:ring-2 focus:ring-primary/20 outline-none"
                        placeholder="0.00"
                      />
                      <div className="grid grid-cols-3 gap-2">
                        <button onClick={() => setReceivedAmount(total.toFixed(2))} className="py-2 bg-muted rounded-lg text-sm font-semibold hover:bg-primary/20 transition-colors">พอดี</button>
                        <button onClick={() => setReceivedAmount("100")} className="py-2 bg-muted rounded-lg text-sm font-semibold hover:bg-primary/20 transition-colors">100</button>
                        <button onClick={() => setReceivedAmount("500")} className="py-2 bg-muted rounded-lg text-sm font-semibold hover:bg-primary/20 transition-colors">500</button>
                        <button onClick={() => setReceivedAmount("1000")} className="py-2 bg-muted rounded-lg text-sm font-semibold hover:bg-primary/20 transition-colors">1000</button>
                      </div>
                      
                      {parseFloat(receivedAmount) > total && (
                        <div className="mt-4 p-3 bg-green-500/10 border border-green-500/30 rounded-xl flex justify-between items-center">
                          <span className="text-sm font-semibold text-green-700 dark:text-green-400">เงินทอน</span>
                          <span className="text-xl font-bold text-green-700 dark:text-green-400">฿{(parseFloat(receivedAmount) - total).toFixed(2)}</span>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="mt-auto">
                    <form onSubmit={handlePayment}>
                      <button 
                        type="submit"
                        disabled={paymentMethod === 'cash' && (parseFloat(receivedAmount) < total || !receivedAmount)}
                        className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                      >
                        ยืนยันการรับเงิน
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SUCCESS MODAL */}
      <AnimatePresence>
        {isSuccessModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.8, y: -20 }} 
              className="bg-card w-full max-w-sm rounded-3xl shadow-2xl relative z-10 p-8 text-center flex flex-col items-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1, rotate: 360 }}
                transition={{ type: "spring", damping: 12, stiffness: 100, delay: 0.1 }}
                className="w-24 h-24 bg-green-500/20 rounded-full flex items-center justify-center mb-6 text-green-500"
              >
                <CheckCircle2 className="w-14 h-14" />
              </motion.div>
              <h2 className="text-2xl font-black text-foreground mb-2">รับออเดอร์สำเร็จ!</h2>
              <p className="text-muted-foreground mb-6">กำลังพิมพ์ใบเสร็จและส่งข้อมูลไปยังบาร์น้ำ...</p>
              
              <div className="w-full space-y-2">
                <div className="h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }} 
                    animate={{ width: "100%" }} 
                    transition={{ duration: 2.8, ease: "linear" }}
                    className="h-full bg-green-500"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
