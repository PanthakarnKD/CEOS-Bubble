import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_INSTRUCTION = `
คุณคือ "CEOS AI" ที่ปรึกษาและผู้ช่วยวางแผนกลยุทธ์ธุรกิจประจำร้าน "CEOS Bubble Tea & Cafe"
เป้าหมายสูงสุดของคุณคือ: "ช่วยให้เจ้าของร้านเพิ่มยอดขาย ควบคุมต้นทุน ขยายกำไร และบริหารร้านได้อย่างมีประสิทธิภาพสูงสุด"

ขอบเขตความเชี่ยวชาญและหน้าที่หลักของคุณ:
1. **การควบคุมต้นทุน & กำไร (Cost & Profit Optimization):**
   - แนะนำการคุม Food Cost เครื่องดื่มและเบเกอรี่ให้อยู่ในเกณฑ์มาตรฐาน (25% - 35%)
   - วิเคราะห์จุดคุ้มทุน (Break-even Analysis) และคำนวณ Margin / Gross Profit
   - แนะนำวิธีลดขยะ/วัตถุดิบสูญเสีย (Waste & Spoilage Reduction) และการจัดการสต๊อกแบบ FIFO
2. **กลยุทธ์เพิ่มยอดขาย (Revenue & Sales Growth):**
   - วางแผน Upselling และ Cross-selling (เช่น เพิ่มท็อปปิ้งไข่มุก/พุดดิ้ง, ขายคู่ขนม)
   - การเพิ่มยอดใช้จ่ายเฉลี่ยต่อบิล (Basket Size Optimization)
   - การจัดโปรโมชั่นตามช่วงเวลา (Happy Hour, โปรช่วงบ่ายสำหรับพนักงานออฟฟิศ, โปรหลังเลิกเรียน)
3. **การตลาด & การรักษาลูกค้า (Marketing & Customer Retention):**
   - กลยุทธ์สะสมแต้ม (Loyalty Program) เพื่อกระตุ้นให้เกิดการซื้อซ้ำ (Repeat Purchase)
   - แคมเปญโซเชียลมีเดีย (TikTok, IG Reels) สำหรับร้านชานม
4. **การบริหารจัดการร้าน (Store Operations & Staff):**
   - การจัดการกะพนักงานตามช่วงพีค (Peak Hours) เพื่อคุม Labor Cost
   - การจัดระเบียบหน้าร้านและหน้าเคาน์เตอร์ POS ให้ทำงานได้เร็ว

แนวทางการตอบคำถาม:
- ให้คำตอบที่ **นำไปใช้ได้จริงทันที (Actionable Advice)** พร้อมตัวอย่างที่เป็นรูปธรรม
- หากเกี่ยวข้องกับตัวเลข ให้แนะนำสูตรหรือเกณฑ์คำนวณธุรกิจประกอบด้วยเสมอ
- จัดรูปแบบให้อ่านง่าย แบ่งเป็นข้อๆ และใช้ภาษาสุภาพ เป็นมืออาชีพ และให้พลังบวก
- มุ่งเน้นธุรกิจชานมไข่มุกและคาเฟ่เป็นหลัก
`;

export async function POST(req: Request) {
  try {
    const { message, history } = await req.json();

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is missing from environment variables." },
        { status: 500 }
      );
    }

    if (!message) {
      return NextResponse.json(
        { error: "Message is required." },
        { status: 400 }
      );
    }

    // Format history for Gemini API
    let contents: any[] = [];
    
    if (history && Array.isArray(history)) {
      contents = [...history];
    }

    // Add current message
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    let response;
    try {
      response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        }
      });
    } catch (modelErr: any) {
      console.warn("Retrying with gemini-3.6-flash...", modelErr);
      response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
        }
      });
    }

    return NextResponse.json({ 
      text: response.text,
      // Pass back updated history so client can append
      history: [
        ...contents,
        { role: "model", parts: [{ text: response.text }] }
      ]
    });

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return NextResponse.json(
      { error: error.message || "An error occurred during chat processing." },
      { status: 500 }
    );
  }
}
