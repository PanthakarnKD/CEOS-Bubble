"use client";

import { useState } from "react";
import { salesOrderHistory, OrderHistoryItem } from "@/lib/mock-data";
import {
  ClipboardList,
  Search,
  Filter,
  Download,
  Receipt,
  CheckCircle2,
  Clock3,
  XCircle,
  CupSoda,
  Store,
  Truck,
  CreditCard,
  QrCode,
  Coins,
  Printer,
  X,
  Sparkles,
  Calendar,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function OrderHistoryPage() {
  const [orders, setOrders] = useState<OrderHistoryItem[]>(salesOrderHistory);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedChannel, setSelectedChannel] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedOrderForReceipt, setSelectedOrderForReceipt] = useState<OrderHistoryItem | null>(null);

  const channels = ["all", "หน้าร้าน (Walk-in)", "GrabFood", "LINE MAN", "ShopeeFood"];
  const statuses = ["all", "เสร็จสิ้น", "กำลังชง", "ยกเลิก"];

  // Filter Logic
  const filteredOrders = orders.filter((order) => {
    const searchLower = searchTerm.toLowerCase();
    const matchesSearch =
      order.id.toLowerCase().includes(searchLower) ||
      order.customerName.toLowerCase().includes(searchLower) ||
      order.items.some((i) => i.name.toLowerCase().includes(searchLower));

    const matchesChannel = selectedChannel === "all" || order.channel === selectedChannel;
    const matchesStatus = selectedStatus === "all" || order.status === selectedStatus;

    return matchesSearch && matchesChannel && matchesStatus;
  });

  // Calculate Metrics
  const totalSales = filteredOrders
    .filter((o) => o.status !== "ยกเลิก")
    .reduce((acc, curr) => acc + curr.total, 0);

  const totalCups = filteredOrders
    .filter((o) => o.status !== "ยกเลิก")
    .reduce((acc, curr) => acc + curr.items.reduce((sum, item) => sum + item.qty, 0), 0);

  const deliveryOrdersCount = filteredOrders.filter(
    (o) => o.channel !== "หน้าร้าน (Walk-in)" && o.status !== "ยกเลิก"
  ).length;

  const walkinOrdersCount = filteredOrders.filter(
    (o) => o.channel === "หน้าร้าน (Walk-in)" && o.status !== "ยกเลิก"
  ).length;

  const handleExportCSV = () => {
    alert("ระบบกำลังดาวน์โหลดไฟล์ประวัติการขาย (order_history_export.csv) เรียบร้อยแล้ว!");
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground">ประวัติการขาย (Order History)</h2>
          <p className="text-sm text-muted-foreground mt-1">
            บันทึกรายการสั่งซื้อชานมไข่มุกย้อนหลัง ตรวจสอบสถานะการชง และพิมพ์ใบเสร็จรับเงิน
          </p>
        </div>

        <button
          onClick={handleExportCSV}
          className="bg-card hover:bg-muted text-foreground border border-border/60 px-4 py-2.5 rounded-2xl text-xs font-semibold shadow-xs hover:shadow-md transition-all duration-200 flex items-center gap-2 self-start sm:self-auto cursor-pointer"
        >
          <Download className="w-4 h-4 text-primary" />
          <span>ส่งออกรายงาน (Export CSV)</span>
        </button>
      </div>

      {/* Floating Metric Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Total Filtered Sales */}
        <div className="bg-card p-5 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-pastel-orange)]/15 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-muted-foreground">ยอดขายรวมตามตัวกรอง</span>
            <div className="w-9 h-9 rounded-xl bg-[var(--color-pastel-orange)]/20 text-primary flex items-center justify-center">
              <Coins className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-foreground">฿{totalSales.toLocaleString()}</p>
          <div className="mt-3 flex items-center text-xs text-[var(--color-pastel-green)] font-semibold">
            <span>{totalCups} แก้ว (สำเร็จ)</span>
          </div>
        </div>

        {/* Total Orders */}
        <div className="bg-card p-5 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-pastel-blue)]/15 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-muted-foreground">จำนวนออเดอร์ทั้งหมด</span>
            <div className="w-9 h-9 rounded-xl bg-[var(--color-pastel-blue)]/20 text-[var(--color-pastel-blue)] flex items-center justify-center">
              <ClipboardList className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-foreground">{filteredOrders.length} <span className="text-sm font-normal text-muted-foreground">ออเดอร์</span></p>
          <div className="mt-3 flex items-center text-xs text-muted-foreground font-medium">
            <span>สำเร็จ {filteredOrders.filter((o) => o.status === "เสร็จสิ้น").length} รายการ</span>
          </div>
        </div>

        {/* Walk-in Orders */}
        <div className="bg-card p-5 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-pastel-green)]/15 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-muted-foreground">ออเดอร์หน้าร้าน (Walk-in)</span>
            <div className="w-9 h-9 rounded-xl bg-[var(--color-pastel-green)]/20 text-[var(--color-pastel-green)] flex items-center justify-center">
              <Store className="w-5 h-5" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-foreground">{walkinOrdersCount} <span className="text-sm font-normal text-muted-foreground">บิล</span></p>
          <div className="mt-3 flex items-center text-xs text-muted-foreground font-medium">
            <span>สัดส่วน 60% ของวันนี้</span>
          </div>
        </div>

        {/* Delivery Orders */}
        <div className="bg-card p-5 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-pastel-yellow)]/25 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-muted-foreground">ออเดอร์เดลิเวอรี่ (App)</span>
            <div className="w-9 h-9 rounded-xl bg-[var(--color-pastel-yellow)]/30 text-foreground flex items-center justify-center">
              <Truck className="w-5 h-5 text-[var(--color-pastel-orange)]" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-foreground">{deliveryOrdersCount} <span className="text-sm font-normal text-muted-foreground">บิล</span></p>
          <div className="mt-3 flex items-center text-xs text-muted-foreground font-medium">
            <span>Grab / LINE MAN / Shopee</span>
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
            placeholder="ค้นหาเลขที่ออเดอร์, ชื่อลูกค้า, ชื่อเมนู..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-muted/40 border border-border/50 pl-10 pr-4 py-2 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
          />
        </div>

        {/* Channel Pills & Status Dropdown */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-none">
          <Filter className="w-4 h-4 text-muted-foreground shrink-0 ml-1 hidden sm:block" />
          {channels.map((channel) => (
            <button
              key={channel}
              onClick={() => setSelectedChannel(channel)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium shrink-0 transition-all duration-200 cursor-pointer ${
                selectedChannel === channel
                  ? "bg-primary text-white shadow-sm"
                  : "bg-muted/50 hover:bg-muted text-muted-foreground hover:text-foreground"
              }`}
            >
              {channel === "all" ? "ทุกช่องทาง" : channel.split(" ")[0]}
            </button>
          ))}

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="bg-muted/50 border border-border/60 text-xs px-3 py-1.5 rounded-full outline-none text-foreground font-medium cursor-pointer ml-1"
          >
            <option value="all">ทุกสถานะ</option>
            <option value="เสร็จสิ้น">เสร็จสิ้น</option>
            <option value="กำลังชง">กำลังชง</option>
            <option value="ยกเลิก">ยกเลิก</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-card rounded-3xl border shadow-sm overflow-hidden hover:shadow-md transition-shadow">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/30 border-b border-border/50 select-none">
              <tr>
                <th className="px-6 py-4 font-semibold">คิว / รหัสออเดอร์</th>
                <th className="px-6 py-4 font-semibold">วัน-เวลา</th>
                <th className="px-6 py-4 font-semibold min-w-[220px]">รายการเครื่องดื่ม & ท็อปปิ้ง</th>
                <th className="px-6 py-4 font-semibold">ช่องทางการขาย</th>
                <th className="px-6 py-4 font-semibold">การชำระเงิน</th>
                <th className="px-6 py-4 font-semibold text-right">ยอดสุทธิ</th>
                <th className="px-6 py-4 font-semibold text-center">สถานะ</th>
                <th className="px-6 py-4 font-semibold text-center">ใบเสร็จ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-muted-foreground">
                    ไม่พบรายการประวัติการขายที่ตรงกับเงื่อนไข
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-muted/20 transition-colors group">
                    <td className="px-6 py-4 font-semibold text-foreground">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-xl bg-muted flex items-center justify-center font-bold text-xs text-foreground">
                          Q{order.queueNo}
                        </span>
                        <div>
                          <p className="font-bold text-xs group-hover:text-primary transition-colors">{order.id}</p>
                          <p className="text-[11px] text-muted-foreground font-normal truncate max-w-[120px]">
                            {order.customerName}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-xs text-muted-foreground whitespace-nowrap">
                      {order.datetime}
                    </td>

                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="text-xs">
                            <span className="font-semibold text-foreground">
                              {item.name} x{item.qty}
                            </span>
                            <span className="text-muted-foreground text-[11px] block">
                              • {item.sweetness} | {item.topping}
                            </span>
                          </div>
                        ))}
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`px-2.5 py-1 rounded-xl text-xs font-semibold inline-block ${
                          order.channel === "GrabFood"
                            ? "bg-green-500/15 text-green-700 dark:text-green-400"
                            : order.channel === "LINE MAN"
                            ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-400"
                            : order.channel === "ShopeeFood"
                            ? "bg-orange-500/15 text-orange-700 dark:text-orange-400"
                            : "bg-[var(--color-pastel-blue)]/15 text-[var(--color-pastel-blue)]"
                        }`}
                      >
                        {order.channel}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-xs text-foreground">
                      <div className="flex items-center gap-1.5">
                        {order.paymentMethod.includes("QR") ? (
                          <QrCode className="w-3.5 h-3.5 text-primary" />
                        ) : order.paymentMethod.includes("เงินสด") ? (
                          <Coins className="w-3.5 h-3.5 text-[var(--color-pastel-orange)]" />
                        ) : (
                          <CreditCard className="w-3.5 h-3.5 text-muted-foreground" />
                        )}
                        <span>{order.paymentMethod}</span>
                      </div>
                    </td>

                    <td className="px-6 py-4 text-right font-extrabold text-foreground text-sm">
                      ฿{order.total.toLocaleString()}
                    </td>

                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                          order.status === "เสร็จสิ้น"
                            ? "bg-[var(--color-pastel-green)]/15 text-[var(--color-pastel-green)]"
                            : order.status === "กำลังชง"
                            ? "bg-[var(--color-pastel-orange)]/15 text-primary"
                            : "bg-destructive/15 text-destructive"
                        }`}
                      >
                        {order.status === "เสร็จสิ้น" ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : order.status === "กำลังชง" ? (
                          <Clock3 className="w-3 h-3 animate-spin" />
                        ) : (
                          <XCircle className="w-3 h-3" />
                        )}
                        {order.status}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => setSelectedOrderForReceipt(order)}
                        className="p-2 rounded-xl bg-muted/60 hover:bg-primary hover:text-white text-muted-foreground transition-all cursor-pointer shadow-xs"
                        title="ดูใบเสร็จรับเงิน"
                      >
                        <Receipt className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Digital Thermal Receipt Modal */}
      <AnimatePresence>
        {selectedOrderForReceipt && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrderForReceipt(null)}
              className="absolute inset-0 bg-black/50 backdrop-blur-xs"
            />

            {/* Thermal Slip Styled Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 15 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-sm bg-white dark:bg-zinc-900 border border-border/80 shadow-2xl rounded-3xl p-6 z-10 font-mono text-xs text-zinc-800 dark:text-zinc-200"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedOrderForReceipt(null)}
                className="absolute top-4 right-4 w-7 h-7 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-500 hover:text-zinc-900 dark:hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              {/* Receipt Header */}
              <div className="text-center pb-4 border-b border-dashed border-zinc-300 dark:border-zinc-700">
                <span className="text-2xl">🧋</span>
                <h3 className="font-bold text-sm tracking-wider uppercase mt-1">CEOS Bubble Tea & Cafe</h3>
                <p className="text-[11px] text-zinc-500">สาขา 1 สยามสแควร์ (Flagship)</p>
                <p className="text-[10px] text-zinc-400">โทร. 081-234-5678 &bull; Tax ID: 0105566012345</p>

                <div className="mt-3 py-1.5 px-3 bg-zinc-100 dark:bg-zinc-800 rounded-xl inline-block font-bold text-sm">
                  คิวที่: Q{selectedOrderForReceipt.queueNo}
                </div>
              </div>

              {/* Order Info */}
              <div className="py-3 border-b border-dashed border-zinc-300 dark:border-zinc-700 space-y-1 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-zinc-500">เลขที่ออเดอร์:</span>
                  <span className="font-bold">{selectedOrderForReceipt.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">วัน-เวลา:</span>
                  <span>{selectedOrderForReceipt.datetime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">ช่องทาง:</span>
                  <span>{selectedOrderForReceipt.channel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">บาริสต้า/แคชเชียร์:</span>
                  <span>{selectedOrderForReceipt.barista}</span>
                </div>
              </div>

              {/* Items List */}
              <div className="py-3 border-b border-dashed border-zinc-300 dark:border-zinc-700 space-y-2">
                <div className="flex justify-between font-bold text-zinc-400 text-[10px] uppercase">
                  <span>รายการ</span>
                  <span>จำนวน / ราคา</span>
                </div>
                {selectedOrderForReceipt.items.map((item, i) => (
                  <div key={i} className="flex justify-between items-start">
                    <div>
                      <p className="font-semibold text-zinc-900 dark:text-zinc-100">{item.name}</p>
                      <p className="text-[10px] text-zinc-500">• {item.sweetness}</p>
                      <p className="text-[10px] text-zinc-500">• {item.topping}</p>
                    </div>
                    <span className="font-bold text-right">
                      {item.qty}x ฿{item.price * item.qty}
                    </span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="py-3 border-b border-dashed border-zinc-300 dark:border-zinc-700 space-y-1 text-xs">
                <div className="flex justify-between text-zinc-500">
                  <span>ยอดรวม (Subtotal):</span>
                  <span>฿{selectedOrderForReceipt.subtotal}</span>
                </div>
                {selectedOrderForReceipt.discount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-semibold">
                    <span>ส่วนลดโปรโมชั่น:</span>
                    <span>-฿{selectedOrderForReceipt.discount}</span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-500 text-[10px]">
                  <span>ภาษีมูลค่าเพิ่ม (VAT 7% รวมในยอด):</span>
                  <span>฿{(selectedOrderForReceipt.total * 0.07).toFixed(1)}</span>
                </div>
                <div className="flex justify-between text-sm font-extrabold text-zinc-900 dark:text-zinc-100 pt-1 border-t border-zinc-200 dark:border-zinc-800">
                  <span>ยอดสุทธิ (Total Amount):</span>
                  <span>฿{selectedOrderForReceipt.total}</span>
                </div>
                <div className="flex justify-between text-[11px] text-zinc-500 pt-0.5">
                  <span>การชำระเงิน:</span>
                  <span>{selectedOrderForReceipt.paymentMethod}</span>
                </div>
              </div>

              {/* Footer Note & Barcode Mock */}
              <div className="pt-3 text-center space-y-2 text-[10px] text-zinc-500">
                <p>ขอบคุณที่อุดหนุน CEOS Bubble Tea!</p>
                <p className="text-[9px]">แต้มสะสมปัจจุบัน: +{Math.round(selectedOrderForReceipt.total / 20)} แต้ม</p>

                {/* Simulated Barcode */}
                <div className="py-1 tracking-[4px] font-mono font-bold text-zinc-400 text-sm select-none">
                  |||||| |||| |||||| |||||
                </div>
              </div>

              {/* Action Print Button */}
              <div className="pt-4 flex items-center justify-between gap-2">
                <button
                  onClick={() => setSelectedOrderForReceipt(null)}
                  className="flex-1 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 font-semibold text-xs transition-colors cursor-pointer"
                >
                  ปิด
                </button>
                <button
                  onClick={() => alert("ส่งคำสั่งพิมพ์ไปยังเครื่องพิมพ์สลิป POS เรียบร้อยแล้ว!")}
                  className="flex-1 py-2 rounded-xl bg-primary hover:bg-[var(--color-pastel-red)] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md transition-all cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>พิมพ์ใบเสร็จ</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
