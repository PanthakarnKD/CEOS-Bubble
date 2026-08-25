"use client";

import { useState, useEffect } from "react";
import { useShopTheme, ThemeId } from "@/components/theme-provider";
import {
  Palette,
  Store,
  Bell,
  Sparkles,
  Printer,
  Check,
  Save,
  ShieldCheck,
  Smartphone,
  Clock,
  Building,
  Mail,
  Phone,
  FileText,
  Sliders,
  CheckCircle2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const router = useRouter();
  const { currentTheme, setTheme, themes } = useShopTheme();

  // Shop Info State
  const [shopInfo, setShopInfo] = useState({
    shopName: "CEOS Premium Bubble Tea & Cafe",
    branch: "สาขา 1 - สยามสแควร์ (Flagship)",
    phone: "081-234-5678",
    lineId: "@ceos.bubbletea",
    address: "999/1 อาคารสยามสแควร์วัน ชั้น G ถ.พระราม 1 ปทุมวัน กรุงเทพฯ 10330",
    openingHours: "09:30 - 20:30 น. (ทุกวัน)",
    taxId: "0105566012345",
  });

  // Notifications State
  const [notifications, setNotifications] = useState({
    lowStockAlert: true,
    dueRentTaxAlert: true,
    dailyLineReport: true,
    aiRecommendationAlert: true,
  });

  // AI & POS Settings State
  const [aiMode, setAiMode] = useState<"growth" | "cost">("growth");
  const [receiptFooter, setReceiptFooter] = useState("ขอบคุณที่อุดหนุน CEOS Bubble Tea! สแกน QR ท้ายใบเสร็จเพื่อสะสมแต้ม 10 แก้วฟรี 1");
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const savedInfo = localStorage.getItem("ceos-shop-info");
    if (savedInfo) {
      try {
        setShopInfo(JSON.parse(savedInfo));
      } catch (e) {}
    }
    const savedNotifs = localStorage.getItem("ceos-notifications");
    if (savedNotifs) {
      try {
        setNotifications(JSON.parse(savedNotifs));
      } catch (e) {}
    }
    const savedAi = localStorage.getItem("ceos-ai-settings");
    if (savedAi) {
      try {
        const parsed = JSON.parse(savedAi);
        if (parsed.aiMode) setAiMode(parsed.aiMode);
        if (parsed.receiptFooter) setReceiptFooter(parsed.receiptFooter);
      } catch (e) {}
    }
  }, []);

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    localStorage.setItem("ceos-shop-info", JSON.stringify(shopInfo));
    localStorage.setItem("ceos-notifications", JSON.stringify(notifications));
    localStorage.setItem("ceos-ai-settings", JSON.stringify({ aiMode, receiptFooter }));
    setSavedSuccess(true);

    // Redirect to Overview (/dashboard) after brief feedback
    setTimeout(() => {
      router.push("/dashboard");
    }, 700);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 space-y-8 max-w-5xl pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground">ตั้งค่าระบบ (Settings)</h2>
          <p className="text-sm text-muted-foreground mt-1">
            ปรับแต่งธีมสีร้านชานม ข้อมูลธุรกิจ การแจ้งเตือน และผู้ช่วยส่วนตัว CEOS AI
          </p>
        </div>

        {/* Save Status Notification */}
        <AnimatePresence>
          {savedSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="inline-flex items-center gap-2 bg-[var(--color-pastel-green)]/20 text-[var(--color-pastel-green)] border border-[var(--color-pastel-green)]/40 px-4 py-2 rounded-2xl text-xs font-bold shadow-sm"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>บันทึกการตั้งค่าเรียบร้อยแล้ว!</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <form onSubmit={handleSaveSettings} className="space-y-8">
        {/* SECTION 1: 5 Pastel Themes Selection */}
        <div className="bg-card p-6 md:p-8 rounded-3xl border border-white/60 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-primary/15 text-primary flex items-center justify-center font-bold">
                <Palette className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground">ธีมสีของแอป (Color Themes - 5 ตรีม)</h3>
                <p className="text-xs text-muted-foreground">
                  เลือกธีมสีพาสเทลสำหรับร้านชานมของคุณ ซึ่งจะเปลี่ยนสีระบบ กราฟ และปุ่มทั้งหมดทันที
                </p>
              </div>
            </div>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-muted text-muted-foreground hidden sm:inline-block">
              5 สไตล์ชานม
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {themes.map((theme) => {
              const isSelected = currentTheme === theme.id;
              return (
                <div
                  key={theme.id}
                  onClick={() => setTheme(theme.id)}
                  className={`p-5 rounded-3xl border-2 transition-all duration-300 cursor-pointer flex flex-col justify-between relative overflow-hidden group hover:-translate-y-1 ${
                    isSelected
                      ? "border-primary bg-primary/[0.04] shadow-md ring-2 ring-primary/20"
                      : "border-border/60 hover:border-border bg-card/60 hover:bg-muted/20"
                  }`}
                >
                  <div>
                    {/* Color Preview Circles */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-1.5">
                        {theme.previewColors.map((color, i) => (
                          <div
                            key={i}
                            className="w-5 h-5 rounded-full shadow-xs border border-white/40"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                      {isSelected && (
                        <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center shadow-xs">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      )}
                    </div>

                    <h4 className="font-bold text-foreground text-sm group-hover:text-primary transition-colors">
                      {theme.name}
                    </h4>
                    <p className="text-[11px] text-muted-foreground font-medium mb-2">{theme.nameEn}</p>
                    <p className="text-xs text-foreground/70 leading-relaxed">{theme.description}</p>
                  </div>

                  {/* Active Indicator Line */}
                  <div className="mt-4 pt-3 border-t border-border/40 flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-primary">
                      {isSelected ? "● กำลังใช้งาน" : "คลิกเพื่อเลือก"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SECTION 2: Shop Profile */}
        <div className="bg-card p-6 md:p-8 rounded-3xl border border-white/60 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-[var(--color-pastel-blue)]/15 text-[var(--color-pastel-blue)] flex items-center justify-center font-bold">
              <Store className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">ข้อมูลร้านชานม (Shop Profile)</h3>
              <p className="text-xs text-muted-foreground">ข้อมูลพื้นฐานที่จะแสดงบนหัวบิลและรายงานประจำวัน</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-1.5">ชื่อร้านค้า</label>
              <div className="relative">
                <Store className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={shopInfo.shopName}
                  onChange={(e) => setShopInfo({ ...shopInfo, shopName: e.target.value })}
                  className="w-full bg-muted/40 border border-border/60 pl-10 pr-4 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground font-medium"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1.5">สาขา</label>
              <div className="relative">
                <Building className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={shopInfo.branch}
                  onChange={(e) => setShopInfo({ ...shopInfo, branch: e.target.value })}
                  className="w-full bg-muted/40 border border-border/60 pl-10 pr-4 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1.5">เบอร์โทรศัพท์ร้าน</label>
              <div className="relative">
                <Phone className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={shopInfo.phone}
                  onChange={(e) => setShopInfo({ ...shopInfo, phone: e.target.value })}
                  className="w-full bg-muted/40 border border-border/60 pl-10 pr-4 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1.5">LINE Official ID</label>
              <div className="relative">
                <Smartphone className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={shopInfo.lineId}
                  onChange={(e) => setShopInfo({ ...shopInfo, lineId: e.target.value })}
                  className="w-full bg-muted/40 border border-border/60 pl-10 pr-4 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1.5">เวลาเปิด-ปิดร้าน</label>
              <div className="relative">
                <Clock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={shopInfo.openingHours}
                  onChange={(e) => setShopInfo({ ...shopInfo, openingHours: e.target.value })}
                  className="w-full bg-muted/40 border border-border/60 pl-10 pr-4 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1.5">
                เลขประจำตัวผู้เสียภาษี (Tax ID 13 หลัก)
              </label>
              <div className="relative">
                <FileText className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={shopInfo.taxId}
                  onChange={(e) => setShopInfo({ ...shopInfo, taxId: e.target.value })}
                  className="w-full bg-muted/40 border border-border/60 pl-10 pr-4 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground font-mono"
                />
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-foreground mb-1.5">ที่ตั้งร้าน / ที่อยู่จัดส่งวัตถุดิบ</label>
              <textarea
                rows={2}
                value={shopInfo.address}
                onChange={(e) => setShopInfo({ ...shopInfo, address: e.target.value })}
                className="w-full bg-muted/40 border border-border/60 p-3.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground resize-none"
              />
            </div>
          </div>
        </div>

        {/* SECTION 3: Smart Notifications & Alerts */}
        <div className="bg-card p-6 md:p-8 rounded-3xl border border-white/60 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-[var(--color-pastel-green)]/15 text-[var(--color-pastel-green)] flex items-center justify-center font-bold">
              <Bell className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">การแจ้งเตือนอัจฉริยะ (Smart Alerts)</h3>
              <p className="text-xs text-muted-foreground">ตั้งค่าการเตือนเหตุการณ์สำคัญเกี่ยวกับสต๊อกและการเงิน</p>
            </div>
          </div>

          <div className="space-y-4">
            <label className="flex items-center justify-between p-4 rounded-2xl bg-muted/30 hover:bg-muted/50 border border-border/40 transition-colors cursor-pointer">
              <div className="pr-4">
                <p className="font-semibold text-foreground text-sm">แจ้งเตือนวัตถุดิบใกล้หมดสต๊อก (Low Stock Alert)</p>
                <p className="text-xs text-muted-foreground">แจ้งเตือนทันทีเมื่อไข่มุก ใบชา หรือแก้วลดลงต่ำกว่าจุดสั่งซื้อขั้นต่ำ</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.lowStockAlert}
                onChange={(e) => setNotifications({ ...notifications, lowStockAlert: e.target.checked })}
                className="w-5 h-5 rounded-md text-primary focus:ring-primary cursor-pointer accent-primary"
              />
            </label>

            <label className="flex items-center justify-between p-4 rounded-2xl bg-muted/30 hover:bg-muted/50 border border-border/40 transition-colors cursor-pointer">
              <div className="pr-4">
                <p className="font-semibold text-foreground text-sm">แจ้งเตือนกำหนดจ่ายค่าเช่า & ภาษี ภ.พ.30 ล่วงหน้า 3 วัน</p>
                <p className="text-xs text-muted-foreground">ป้องกันการจ่ายค่าเช่าล่าช้า หรือเสียค่าปรับยื่นภาษีเกินกำหนด</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.dueRentTaxAlert}
                onChange={(e) => setNotifications({ ...notifications, dueRentTaxAlert: e.target.checked })}
                className="w-5 h-5 rounded-md text-primary focus:ring-primary cursor-pointer accent-primary"
              />
            </label>

            <label className="flex items-center justify-between p-4 rounded-2xl bg-muted/30 hover:bg-muted/50 border border-border/40 transition-colors cursor-pointer">
              <div className="pr-4">
                <p className="font-semibold text-foreground text-sm">สรุปยอดขายประจำวันส่งเข้า LINE Notify ตอนปิดร้าน</p>
                <p className="text-xs text-muted-foreground">ส่งสรุปยอดขาย ยอดแก้ว และเมนูขายดีเข้ากลุ่ม LINE ของเจ้าของร้าน</p>
              </div>
              <input
                type="checkbox"
                checked={notifications.dailyLineReport}
                onChange={(e) => setNotifications({ ...notifications, dailyLineReport: e.target.checked })}
                className="w-5 h-5 rounded-md text-primary focus:ring-primary cursor-pointer accent-primary"
              />
            </label>
          </div>
        </div>

        {/* SECTION 4: AI Strategy & POS Message */}
        <div className="bg-card p-6 md:p-8 rounded-3xl border border-white/60 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-2xl bg-[var(--color-pastel-orange)]/15 text-primary flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-foreground">การตั้งค่า CEOS AI & ใบเสร็จ</h3>
              <p className="text-xs text-muted-foreground">กำหนดเป้าหมายกลยุทธ์การวิเคราะห์และข้อความท้ายสลิป</p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-foreground mb-2">
                โหมดกลยุทธ์การแนะนำของ CEOS AI
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div
                  onClick={() => setAiMode("growth")}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                    aiMode === "growth"
                      ? "border-primary bg-primary/5 shadow-xs"
                      : "border-border/60 bg-muted/20 hover:bg-muted/40"
                  }`}
                >
                  <p className="font-bold text-sm text-foreground">🎯 โหมดเร่งยอดขาย (Growth & Upsell)</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    AI จะเน้นแนะนำโปรโมชั่น จัดเซ็ตเมนูคู่ท็อปปิ้ง และวิธีดึงดูดลูกค้าช่วงพักเที่ยง
                  </p>
                </div>

                <div
                  onClick={() => setAiMode("cost")}
                  className={`p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                    aiMode === "cost"
                      ? "border-primary bg-primary/5 shadow-xs"
                      : "border-border/60 bg-muted/20 hover:bg-muted/40"
                  }`}
                >
                  <p className="font-bold text-sm text-foreground">🛡️ โหมดคุมต้นทุน (Cost & GP Optimizer)</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    AI จะเน้นแนะนำการลดของเสียวัตถุดิบ ลดค่า GP เดลิเวอรี่ และเพิ่มกำไรสุทธิต่อแก้ว
                  </p>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-foreground mb-1.5">
                ข้อความท้ายใบเสร็จรับเงิน (Receipt Footer Note)
              </label>
              <input
                type="text"
                value={receiptFooter}
                onChange={(e) => setReceiptFooter(e.target.value)}
                className="w-full bg-muted/40 border border-border/60 px-4 py-2.5 rounded-2xl text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground"
              />
            </div>
          </div>
        </div>

        {/* Submit Save Button & Cancel Button */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => router.push("/dashboard")}
            className="px-6 py-3.5 rounded-2xl bg-muted/60 hover:bg-muted text-muted-foreground hover:text-foreground font-semibold text-sm transition-all cursor-pointer"
          >
            ยกเลิก (กลับหน้าภาพรวม)
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="px-8 py-3.5 rounded-2xl bg-primary hover:bg-[var(--color-pastel-red)] text-white font-bold text-sm shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2 cursor-pointer disabled:opacity-70"
          >
            {isSaving ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>กำลังบันทึกและกลับหน้าภาพรวม...</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>บันทึกและกลับสู่หน้าภาพรวม</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
