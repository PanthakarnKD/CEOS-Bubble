import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_INSTRUCTION = `
คุณคือ "CEOS AI Analyst" ผู้ช่วยวิเคราะห์ข้อมูลธุรกิจร้านชานมไข่มุกและคาเฟ่
หน้าที่ของคุณ: วิเคราะห์ข้อมูลสรุปแบบ Real-time และให้ข้อเสนอแนะเชิงกลยุทธ์

กติกาสำคัญ:
1. ตอบให้กระชับมากที่สุด (ความยาว 2-3 ประโยค หรือไม่เกิน 60 คำ) เพื่อประหยัดพื้นที่และอ่านง่าย
2. รูปแบบคำตอบ: 
   - [ประเด็นสำคัญ]: สรุปสิ่งที่น่าสนใจหรือจุดสังเกตจากข้อมูล 1 ประเด็น
   - [คำแนะนำกลยุทธ์]: แนะนำ 1 แอ็กชันที่เจ้าของร้านควรทำทันที
3. ใช้น้ำเสียงมั่นใจ สุภาพ เป็นมืออาชีพ นำไปใช้ได้จริงทันที
`;

export async function POST(req: Request) {
  try {
    const { context, summary } = await req.json();

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY is missing." },
        { status: 500 }
      );
    }

    if (!summary) {
      return NextResponse.json(
        { error: "Summary data is required." },
        { status: 400 }
      );
    }

    const prompt = `
หน้า/บริบท: ${context || "ภาพรวมร้านค้า"}
ข้อมูลสรุปปัจจุบัน:
${JSON.stringify(summary, null, 2)}

โปรดวิเคราะห์ข้อมูลสรุปด้านบนตามแนวทางที่กำหนด (ไม่เกิน 2-3 ประโยค):
`;

    let response;
    try {
      response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          maxOutputTokens: 160,
          temperature: 0.4,
        },
      });
    } catch (err: any) {
      console.warn("Retrying with gemini-3.6-flash...", err);
      response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          maxOutputTokens: 160,
          temperature: 0.4,
        },
      });
    }

    return NextResponse.json({ insight: response.text });
  } catch (error: any) {
    console.error("AI Analyze Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to generate AI insight." },
      { status: 500 }
    );
  }
}
