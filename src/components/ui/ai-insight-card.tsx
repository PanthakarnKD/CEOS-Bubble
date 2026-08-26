"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { Sparkles, RefreshCw, Bot } from "lucide-react";

interface AIInsightCardProps {
  title?: string;
  context: string;
  summaryData: Record<string, any>;
  defaultInsight?: string;
  className?: string;
  compact?: boolean;
}

export function AIInsightCard({
  title = "การวิเคราะห์และกลยุทธ์จาก CEOS AI",
  context,
  summaryData,
  defaultInsight,
  className = "",
  compact = false,
}: AIInsightCardProps) {
  const [insight, setInsight] = useState<string>(defaultInsight || "");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Keep track of the last analyzed payload to avoid duplicate calls
  const lastAnalyzedRef = useRef<string>("");

  const fetchInsight = useCallback(async (force = false) => {
    const payloadString = JSON.stringify({ context, summaryData });
    if (!force && lastAnalyzedRef.current === payloadString && insight) {
      return;
    }

    setIsLoading(true);
    setError(null);
    lastAnalyzedRef.current = payloadString;

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ context, summary: summaryData }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "เกิดข้อผิดพลาดในการวิเคราะห์");
      }

      setInsight(data.insight || defaultInsight || "ยังไม่มีข้อมูลวิเคราะห์ในขณะนี้");
    } catch (err: any) {
      console.error("Failed to load AI insight:", err);
      setError(err.message);
      if (!insight && defaultInsight) {
        setInsight(defaultInsight);
      }
    } finally {
      setIsLoading(false);
    }
  }, [context, summaryData, defaultInsight, insight]);

  useEffect(() => {
    fetchInsight();
  }, [fetchInsight]);

  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-border/80 bg-gradient-to-r from-[var(--color-pastel-orange)]/10 via-card to-[var(--color-pastel-yellow)]/15 shadow-sm transition-all duration-300 hover:shadow-md ${
        compact ? "p-4 md:p-5" : "p-5 md:p-6"
      } ${className}`}
    >
      {/* Background ambient glow */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[var(--color-pastel-orange)]/15 blur-2xl" />

      <div className="relative z-10 flex flex-col gap-3">
        {/* Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[var(--color-pastel-orange)] to-[var(--color-pastel-red)] text-white shadow-xs">
              <Sparkles className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-sm md:text-base font-bold text-foreground">{title}</h4>
                <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-extrabold text-primary">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                  REAL-TIME
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => fetchInsight(true)}
            disabled={isLoading}
            className="flex items-center gap-1.5 rounded-xl border border-border/50 bg-background/80 px-2.5 py-1.5 text-xs font-semibold text-muted-foreground shadow-2xs transition-all hover:bg-background hover:text-foreground active:scale-95 disabled:opacity-50 cursor-pointer"
            title="วิเคราะห์ข้อมูลใหม่อีกครั้ง"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${isLoading ? "animate-spin text-primary" : ""}`} />
            <span className="hidden sm:inline">วิเคราะห์ใหม่</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="min-h-[44px] flex items-center">
          {isLoading ? (
            <div className="flex w-full items-center gap-3 py-1">
              <div className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-primary border-t-transparent shrink-0" />
              <div className="w-full space-y-1.5">
                <div className="h-3 w-4/5 animate-pulse rounded bg-muted-foreground/20" />
                <div className="h-3 w-3/5 animate-pulse rounded bg-muted-foreground/15" />
              </div>
            </div>
          ) : error && !insight ? (
            <p className="text-xs text-destructive font-medium">
              ไม่สามารถโหลดบทวิเคราะห์ได้: {error}
            </p>
          ) : (
            <div className="text-xs md:text-sm text-foreground/90 font-medium leading-relaxed whitespace-pre-line">
              {insight}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
