"use client";
import { ArrowUpRight, Clock, CheckCircle2, Clock3 } from "lucide-react";
import { recentOrders } from "@/lib/mock-data";

export default function DashboardPage() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-3xl font-bold text-foreground">ภาพรวมร้านชานม (Shop Overview)</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card p-6 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-pastel-orange)]/15 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
          <h3 className="text-muted-foreground font-medium mb-2">ยอดขายวันนี้</h3>
          <p className="text-4xl font-extrabold text-foreground">฿25,500</p>
          <div className="mt-4 flex items-center text-sm text-[var(--color-pastel-green)] font-semibold">
            <ArrowUpRight className="w-4 h-4 mr-1" />
            <span>+12.5% จากเมื่อวาน</span>
          </div>
        </div>
        
        <div className="bg-card p-6 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--color-pastel-blue)]/15 rounded-full blur-2xl -mr-10 -mt-10 group-hover:scale-150 transition-transform duration-500" />
          <h3 className="text-muted-foreground font-medium mb-2">จำนวนแก้วที่ขายได้</h3>
          <p className="text-4xl font-extrabold text-foreground">425 <span className="text-xl font-medium text-muted-foreground">แก้ว</span></p>
          <div className="mt-4 flex items-center text-sm text-[var(--color-pastel-green)] font-semibold">
            <ArrowUpRight className="w-4 h-4 mr-1" />
            <span>ชานมไต้หวันขายดีสุด (120 แก้ว)</span>
          </div>
        </div>
        
        <div className="bg-gradient-to-br from-[var(--color-pastel-orange)]/15 to-[var(--color-pastel-red)]/15 p-6 rounded-3xl border border-white/60 shadow-sm hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 cursor-pointer">
          <h3 className="text-primary font-bold mb-2 flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
            </span>
            คำแนะนำจาก CEOS AI
          </h3>
          <p className="text-sm text-foreground/90 leading-relaxed font-medium">
            "ไข่มุกดำใกล้หมดสต๊อก (เหลือ 3kg) และช่วง 12:00-14:00 น. จะมีออเดอร์หนาแน่น แนะนำให้ต้มไข่มุกเพิ่ม 2kg ทันทีเพื่อเตรียมรับลูกค้าช่วงบ่ายครับ"
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold text-foreground mb-4">ออเดอร์ล่าสุด (Recent Orders)</h3>
        <div className="bg-card rounded-3xl border shadow-sm overflow-hidden hover:shadow-md transition-shadow">
          <div className="divide-y divide-border/50">
            {recentOrders.map((order, i) => (
              <div key={i} className="p-4 flex items-center justify-between hover:bg-muted/30 transition-colors">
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
