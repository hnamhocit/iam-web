"use client";

import { Check, Copy } from "lucide-react";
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
      className="scroll-mt-18 pt-6 border-t border-border space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs font-medium text-muted-foreground">
            GET
          </span>
          <h3 className="font-mono text-base sm:text-lg font-semibold text-foreground">
            /.well-known/openid-configuration &amp; jwks.json
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onCopy(oidcUrl, "ep4")}
            className="inline-flex items-center gap-1.5 rounded-full bg-secondary hover:bg-accent px-3 py-1 text-xs font-medium text-secondary-foreground transition-colors cursor-pointer"
          >
            {copiedKey === "ep4" ? (
              <Check className="h-3 w-3 text-success" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
            <span>{copiedKey === "ep4" ? "Đã sao chép" : "OIDC URL"}</span>
          </button>
          <button
            type="button"
            onClick={() => onCopy(jwksUrl, "ep4-jwks")}
            className="inline-flex items-center gap-1.5 rounded-full bg-secondary hover:bg-accent px-3 py-1 text-xs font-medium text-secondary-foreground transition-colors cursor-pointer"
          >
            {copiedKey === "ep4-jwks" ? (
              <Check className="h-3 w-3 text-success" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
            <span>
              {copiedKey === "ep4-jwks" ? "Đã sao chép" : "JWKS URL"}
            </span>
          </button>
        </div>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed">
        Metadata cấu hình chuẩn OpenID Connect và tập khóa công khai{" "}
        <code className="font-mono text-xs text-foreground">
          /.well-known/jwks.json
        </code>
        . Thư viện OAuth/JWT (Auth.js, NextAuth, jose, Passport) có thể đọc trực
        tiếp 2 endpoint này để tự động cấu hình URL xác thực và verify chữ ký JWT
        RS256.
      </p>

      <div className="rounded-2xl border border-border bg-surface-code p-4 sm:p-5 overflow-x-auto">
        <CodeHighlighter
          language="curl"
          code={`# 1. OpenID Connect Discovery Metadata\ncurl -X GET ${oidcUrl}\n\n# 2. JSON Web Key Set (Public Key để Verify JWT Local)\ncurl -X GET ${jwksUrl}`}
        />
      </div>
    </div>
  );
}
