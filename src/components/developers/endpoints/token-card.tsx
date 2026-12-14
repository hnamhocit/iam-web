"use client";

import { Check, Copy } from "lucide-react";
import { CodeHighlighter } from "../code-highlighter";
import { CANONICAL_GATEWAY_URL } from "../developer-hub-data";

interface Props {
  copiedKey: string | null;
  onCopy: (text: string, key: string) => void;
  gatewayUrl?: string;
}

export function TokenEndpointCard({
  copiedKey,
  onCopy,
  gatewayUrl = CANONICAL_GATEWAY_URL,
}: Props) {
  const curlCmd = `curl -X POST "${gatewayUrl}/oauth/token" \\
  -H "Content-Type: application/json" \\
  -d '{
    "grant_type": "authorization_code",
    "client_id": "vntez_c18f43a315d368109d4d8aca",
    "code": "AUTH_CODE",
    "code_verifier": "PKCE_VERIFIER",
    "redirect_uri": "https://your-app.com/callback"
  }'`;

  const responseJson = `{
  "access_token": "eyJhbGciOiJSUzI1NiIs...",
  "token_type": "Bearer",
  "expires_in": 3600,
  "scope": "openid profile email"
}`;

  return (
    <div
      id="ep-token"
      className="scroll-mt-18 pt-6 border-t border-border space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs font-medium text-muted-foreground">
            POST
          </span>
          <h3 className="font-mono text-base sm:text-lg font-semibold text-foreground">
            /oauth/token
          </h3>
        </div>

        <button
          type="button"
          onClick={() => onCopy(curlCmd, "ep2")}
          className="inline-flex items-center gap-1.5 rounded-full bg-secondary hover:bg-accent px-3 py-1 text-xs font-medium text-secondary-foreground transition-colors cursor-pointer"
        >
          {copiedKey === "ep2" ? (
            <Check className="h-3 w-3 text-success" />
          ) : (
            <Copy className="h-3 w-3" />
          )}
          <span>{copiedKey === "ep2" ? "Đã sao chép" : "Sao chép cURL"}</span>
        </button>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed">
        Gửi mã xác thực kèm{" "}
        <code className="font-mono text-xs text-foreground">code_verifier</code>{" "}
        gốc lên server để nhận JWT Access Token (hỗ trợ{" "}
        <code className="font-mono text-xs">application/json</code>,{" "}
        <code className="font-mono text-xs">
          application/x-www-form-urlencoded
        </code>{" "}
        và <code className="font-mono text-xs">multipart/form-data</code>; không
        bắt buộc <code className="font-mono text-xs">client_secret</code> cho
        PKCE public client).
      </p>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-border bg-surface-code p-4 sm:p-5 space-y-2.5 overflow-x-auto">
          <div className="font-mono text-[11px] text-surface-code-muted">
            Request cURL (POST)
          </div>
          <CodeHighlighter code={curlCmd} language="curl" />
        </div>

        <div className="rounded-2xl border border-border bg-surface-code p-4 sm:p-5 space-y-2.5 overflow-x-auto">
          <div className="font-mono text-[11px] text-success">
            Response JSON (200 OK)
          </div>
          <CodeHighlighter code={responseJson} language="json" />
        </div>
      </div>
    </div>
  );
}
