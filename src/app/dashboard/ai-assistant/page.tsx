"use client";

import { useState, useRef, useEffect } from "react";
import { Send, User, Sparkles, Loader2 } from "lucide-react";

type Message = {
  role: "user" | "model";
  text: string;
};

type HistoryItem = {
  role: "user" | "model";
  parts: { text: string }[];
};

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      text: "สวัสดีครับ! ผม CEOS AI ผู้ช่วยบริหารร้านชานมไข่มุกของคุณ วันนี้มีอะไรให้ผมช่วยไหมครับ? คุณสามารถถามเรื่องยอดขาย การจัดโปรโมชั่น หรือวิเคราะห์ข้อมูลลูกค้าได้เลยครับ",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue.trim();
    setInputValue("");
    
    // Optimistic UI update
    setMessages((prev) => [...prev, { role: "user", text: userMessage }]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          history: history,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch response from AI");
      }

      setMessages((prev) => [...prev, { role: "model", text: data.text }]);
      setHistory(data.history);

    } catch (error: any) {
      console.error(error);
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          text: `ขออภัยครับ เกิดข้อผิดพลาดในการประมวลผล: ${error.message} โปรดลองใหม่อีกครั้ง หรือตรวจสอบว่าได้ตั้งค่า GEMINI_API_KEY ถูกต้องแล้วหรือไม่`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] md:h-[calc(100vh-10rem)] flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-2 mb-4 md:mb-6">
        <Sparkles className="w-6 h-6 text-primary" />
        <h2 className="text-2xl md:text-3xl font-bold text-foreground">ผู้ช่วยส่วนตัว AI</h2>
      </div>
      
      <div className="flex-1 bg-card rounded-2xl md:rounded-3xl border border-border shadow-sm flex flex-col overflow-hidden relative">
        {/* Chat Messages Area */}
        <div className="flex-1 p-4 md:p-6 flex flex-col gap-6 overflow-y-auto bg-muted/5">
          {messages.map((msg, index) => (
            <div 
              key={index} 
              className={`flex items-start gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            >
              {/* Avatar */}
              <div 
                className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center font-bold shrink-0 text-white shadow-sm
                  ${msg.role === "user" 
                    ? "bg-primary" 
                    : "bg-gradient-to-br from-[var(--color-pastel-orange)] to-[var(--color-pastel-red)]"
                  }
                `}
              >
                {msg.role === "user" ? <User className="w-4 h-4 md:w-5 md:h-5" /> : "AI"}
              </div>
              
              {/* Message Bubble */}
              <div 
                className={`p-3 md:p-4 rounded-2xl max-w-[85%] md:max-w-[75%] text-sm md:text-base shadow-sm whitespace-pre-wrap
                  ${msg.role === "user" 
                    ? "bg-primary text-white rounded-tr-sm" 
                    : "bg-background border border-border rounded-tl-sm text-foreground"
                  }
                `}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {/* Loading Indicator */}
          {isLoading && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-[var(--color-pastel-orange)] to-[var(--color-pastel-red)] flex items-center justify-center text-white font-bold shrink-0 shadow-sm">
                AI
              </div>
              <div className="p-4 rounded-2xl rounded-tl-sm bg-background border border-border flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-primary" />
                <span className="text-sm text-muted-foreground animate-pulse">กำลังประมวลผล...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-3 md:p-4 border-t border-border bg-card">
          <form 
            onSubmit={handleSendMessage}
            className="bg-background rounded-full border border-border px-2 py-1.5 md:px-4 md:py-2 flex items-center shadow-inner focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all"
          >
            <input 
              type="text" 
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="พิมพ์คำถามหรือขอคำแนะนำจาก AI เช่น 'โปรดวิเคราะห์ยอดขายชาเขียว'..." 
              className="flex-1 bg-transparent border-none outline-none text-sm text-foreground px-2 md:px-3 h-10 w-full"
              disabled={isLoading}
            />
            <button 
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              className={`w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-all shrink-0
                ${!inputValue.trim() || isLoading 
                  ? "bg-muted text-muted-foreground cursor-not-allowed" 
                  : "bg-primary text-white shadow-md hover:bg-primary/90 hover:scale-105 active:scale-95"
                }
              `}
            >
              <Send className="w-4 h-4 md:w-5 md:h-5 ml-[-2px] mt-[1px]" />
            </button>
          </form>
          <div className="text-center mt-2">
            <span className="text-[10px] text-muted-foreground">CEOS AI อาจให้ข้อมูลที่ไม่ถูกต้องได้ในบางครั้ง โปรดตรวจสอบข้อมูลสำคัญอีกครั้ง</span>
          </div>
        </div>
      </div>
    </div>
  );
}
