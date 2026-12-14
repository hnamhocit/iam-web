"use client";

import { Check, Copy } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CodeHighlighter } from "../code-highlighter";

import { CANONICAL_GATEWAY_URL } from "../developer-hub-data";

interface Props {
  copiedKey: string | null;
  onCopy: (text: string, key: string) => void;
  gatewayUrl?: string;
}

export function DiscoveryEndpointCard({
  copiedKey,
  onCopy,
  gatewayUrl = CANONICAL_GATEWAY_URL,
}: Props) {
  const oidcUrl = `${gatewayUrl}/.well-known/openid-configuration`;
  const jwksUrl = `${gatewayUrl}/.well-known/jwks.json`;

  return (
    <div
      id="ep-discovery"
      className="scroll-mt-24 rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-5 shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-border/60">
        <div className="flex items-center gap-3">
          <span className="rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-mono text-xs font-bold px-2.5 py-1">
            GET
          </span>
          <h3 className="font-mono text-base sm:text-xl font-bold text-foreground">
            /.well-known/openid-configuration &amp; jwks.json
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="outline" className="font-mono text-[11px]">
            OIDC Discovery · JWKS
          </Badge>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onCopy(oidcUrl, "ep4")}
            className="gap-1.5 text-xs h-8"
          >
            {copiedKey === "ep4" ? (
              <Check className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span>{copiedKey === "ep4" ? "Đã sao chép" : "Copy OIDC URL"}</span>
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onCopy(jwksUrl, "ep4-jwks")}
            className="gap-1.5 text-xs h-8"
          >
            {copiedKey === "ep4-jwks" ? (
              <Check className="h-3.5 w-3.5 text-emerald-500" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span>
              {copiedKey === "ep4-jwks" ? "Đã sao chép" : "Copy JWKS URL"}
            </span>
          </Button>
        </div>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed font-sans">
        Metadata cấu hình chuẩn OpenID Connect và tập khóa công khai{" "}
        <code className="font-mono text-xs text-foreground">
          /.well-known/jwks.json
        </code>
        . Thư viện OAuth/JWT (Auth.js, NextAuth, jose, Passport) có thể đọc trực
        tiếp 2 endpoint này để tự động cấu hình URL xác thực và verify chữ ký
        JWT RS256.
      </p>

      <div className="rounded-xl bg-[#080d16] border border-white/[0.08] p-5 sm:p-6 overflow-x-auto">
        <CodeHighlighter
          language="curl"
          code={`# 1. OpenID Connect Discovery Metadata\ncurl -X GET ${oidcUrl}\n\n# 2. JSON Web Key Set (Public Key để Verify JWT Local)\ncurl -X GET ${jwksUrl}`}
        />
      </div>
    </div>
  );
}
