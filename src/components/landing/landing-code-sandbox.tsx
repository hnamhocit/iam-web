"use client";

import { Check, ChevronRight, Copy } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { CodeHighlighter } from "./code-highlighter";
import { CODE_EXAMPLES } from "./code-examples-data";

export function LandingCodeSandbox() {
  const [activeTab, setActiveTab] =
    useState<keyof typeof CODE_EXAMPLES>("typescript");
  const [copied, setCopied] = useState(false);

  const activeSnippet = CODE_EXAMPLES[activeTab];

  const handleCopy = () => {
    navigator.clipboard.writeText(activeSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="sandbox"
      className="scroll-mt-16 w-full max-w-6xl mx-auto px-4 sm:px-6 py-20 sm:py-24"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div className="space-y-2 max-w-xl">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-foreground leading-[1.12]">
            Tích hợp với 3 dòng mã hoặc 1 Prompt AI.
          </h2>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Chọn mã nguồn mẫu hoặc sao chép Master Prompt cho Cursor, Windsurf,
            Claude Code để trợ lý AI tự động cài đặt luồng xác thực an toàn.
          </p>
        </div>

        <Link
          href="/developers"
          className="inline-flex items-center gap-1 text-sm font-normal text-primary hover:underline underline-offset-4 shrink-0"
        >
          <span>Vào Developer Hub</span>
          <ChevronRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Flat Dark Code Container */}
      <div className="rounded-2xl border border-border bg-surface-code overflow-hidden text-surface-code-foreground">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] px-4 sm:px-5 py-2.5">
          <div className="flex items-center gap-1 overflow-x-auto">
            {(
              Object.keys(CODE_EXAMPLES) as (keyof typeof CODE_EXAMPLES)[]
            ).map((key) => {
              const item = CODE_EXAMPLES[key];
              const isActive = activeTab === key;
              return (
                <button
                  key={key}
                  onClick={() => setActiveTab(key)}
                  type="button"
                  className={`rounded-md px-3 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? "bg-white/14 text-surface-code-foreground"
                      : "text-surface-code-muted hover:text-surface-code-foreground"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <button
            onClick={handleCopy}
            type="button"
            className="inline-flex items-center gap-1.5 rounded-md bg-white/10 hover:bg-white/15 px-3 py-1 text-xs font-medium text-surface-code-foreground transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-success" />
                <span className="text-success">Đã sao chép</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Sao chép</span>
              </>
            )}
          </button>
        </div>

        {/* Code Area */}
        <div className="p-5 sm:p-6 overflow-x-auto max-h-[460px] font-mono leading-relaxed">
          {activeTab === "curl" ? (
            <CodeHighlighter code={activeSnippet.code} language="curl" />
          ) : activeTab === "typescript" ? (
            <CodeHighlighter code={activeSnippet.code} language="typescript" />
          ) : (
            <pre className="whitespace-pre-wrap text-surface-code-foreground/90 font-mono text-xs sm:text-sm leading-relaxed">
              {activeSnippet.code}
            </pre>
          )}
        </div>

        {/* Footer info */}
        <div className="flex items-center justify-between border-t border-white/[0.08] px-4 sm:px-5 py-2 text-[11px] font-mono text-surface-code-muted">
          <span>Ready for production</span>
          <span className="truncate">{activeSnippet.filename}</span>
        </div>
      </div>
    </section>
  );
}
