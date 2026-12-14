"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { MASTER_PROMPT } from "./developer-hub-data";

export function AiPromptsTab() {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText(MASTER_PROMPT);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-border">
        <div className="space-y-1.5">
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-foreground">
            Master Integration Prompt
          </h1>
          <p className="text-sm text-muted-foreground">
            Sao chép và dán trực tiếp vào Cursor Composer, Claude Code, Windsurf
            hoặc ChatGPT.
          </p>
        </div>

        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-full bg-primary text-primary-foreground hover:bg-primary-hover px-4 py-2 text-xs font-medium transition-colors cursor-pointer shrink-0"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>Đã sao chép</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Sao chép Prompt</span>
            </>
          )}
        </button>
      </div>

      <div className="rounded-2xl border border-border bg-surface-code p-5 sm:p-6 font-mono text-xs sm:text-sm text-surface-code-foreground/90 max-h-[680px] overflow-y-auto leading-relaxed select-text">
        <pre className="whitespace-pre-wrap">{MASTER_PROMPT}</pre>
      </div>
    </div>
  );
}
