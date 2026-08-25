export default function AIAssistantPage() {
  return (
    <div className="h-full flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-3xl font-bold text-foreground mb-6">ผู้ช่วยส่วนตัว AI (CEOS AI Assistant)</h2>
      <div className="flex-1 bg-card rounded-3xl border shadow-sm flex flex-col overflow-hidden relative">
        <div className="flex-1 p-6 flex flex-col gap-4 overflow-y-auto">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--color-pastel-orange)] to-[var(--color-pastel-red)] flex items-center justify-center text-white font-bold shrink-0">
              AI
            </div>
            <div className="bg-muted p-4 rounded-2xl rounded-tl-sm text-foreground max-w-[80%]">
              <p>สวัสดีครับ! ผม CEOS AI ผู้ช่วยบริหารร้านชานมไข่มุกของคุณ วันนี้มีอะไรให้ผมช่วยไหมครับ?</p>
              <ul className="mt-3 space-y-1 text-sm text-muted-foreground list-disc list-inside">
                <li>สรุปยอดขายชานมไต้หวันวันนี้</li>
                <li>วิเคราะห์ว่าควรสั่งไข่มุกเพิ่มเท่าไหร่</li>
                <li>จัดโปรโมชั่นสำหรับลูกค้านักเรียนช่วงเย็น</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="p-4 border-t border-border/50 bg-muted/10">
          <div className="bg-background rounded-full border px-4 py-3 flex items-center shadow-inner">
            <input 
              type="text" 
              placeholder="พิมพ์คำถามหรือขอคำแนะนำจาก AI เช่น 'โปรดวิเคราะห์ยอดขายชาเขียว'..." 
              className="flex-1 bg-transparent border-none outline-none text-sm text-foreground"
              disabled
            />
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white cursor-pointer opacity-50">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
