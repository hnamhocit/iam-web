"use client";

import { Check, Copy } from "lucide-react";
import { CodeHighlighter } from "../code-highlighter";
import { CANONICAL_GATEWAY_URL } from "../developer-hub-data";

interface Props {
  copiedKey: string | null;
  onCopy: (text: string, key: string) => void;
  gatewayUrl?: string;
}

export function AuthorizeEndpointCard({
  copiedKey,
  onCopy,
  gatewayUrl = CANONICAL_GATEWAY_URL,
}: Props) {
  const url = `${gatewayUrl}/oauth/authorize?client_id=vntez_c18f43a315d368109d4d8aca&redirect_uri=https://your-app.com/callback&response_type=code&state=xyz123abc&code_challenge=E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM&code_challenge_method=S256`;

  return (
    <div id="ep-authorize" className="scroll-mt-18 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs font-medium text-muted-foreground">
            GET
          </span>
          <h3 className="font-mono text-base sm:text-lg font-semibold text-foreground">
            /oauth/authorize
          </h3>
        </div>

        <button
          type="button"
          onClick={() => onCopy(url, "ep1")}
          className="inline-flex items-center gap-1.5 rounded-full bg-secondary hover:bg-accent px-3 py-1 text-xs font-medium text-secondary-foreground transition-colors cursor-pointer"
        >
          {copiedKey === "ep1" ? (
            <Check className="h-3 w-3 text-success" />
          ) : (
            <Copy className="h-3 w-3" />
          )}
          <span>{copiedKey === "ep1" ? "Đã sao chép" : "Sao chép URL"}</span>
        </button>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed">
        Màn hình xác thực và phê duyệt ủy quyền. Sau khi người dùng đồng ý, cổng
        VNTEZ IAM phát sinh mã{" "}
        <code className="font-mono text-xs text-foreground">code</code> và
        chuyển hướng trình duyệt về{" "}
        <code className="font-mono text-xs text-foreground">
          redirect_uri?code=...&amp;state=...
        </code>
        .
      </p>

      <div className="rounded-2xl bg-card p-5 space-y-2.5 text-xs">
        <div className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
          Tham số Query (RFC 6749 §4.1.1)
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-muted-foreground">
          <div>
            <code className="text-foreground font-medium">app_id</code>{" "}
            <span className="text-[11px] text-primary font-mono">
              (hoặc client_id)
            </span>
            : Mã định danh ứng dụng trong bảng apps
          </div>
          <div>
            <code className="text-foreground font-medium">redirect_uri</code>:
            URL callback đã đăng ký (bắt buộc)
          </div>
          <div>
            <code className="text-foreground font-medium">response_type</code>:
            Cố định là <code className="font-mono">code</code> (bắt buộc)
          </div>
          <div>
            <code className="text-foreground font-medium">state</code>: Chuỗi
            ngẫu nhiên 32 ký tự chống CSRF (bắt buộc)
          </div>
          <div>
            <code className="text-foreground font-medium">code_challenge</code>:
            SHA-256 base64url của verifier (bắt buộc)
          </div>
          <div>
            <code className="text-foreground font-medium">
              code_challenge_method
            </code>
            : Cố định là <code className="font-mono">S256</code> (bắt buộc)
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-surface-code p-4 sm:p-5 overflow-x-auto">
        <CodeHighlighter
          language="curl"
          code={`GET ${gatewayUrl}/oauth/authorize \\
  ?client_id=vntez_c18f43a315d368109d4d8aca \\
  &redirect_uri=https://your-app.com/callback \\
  &response_type=code \\
  &state=xyz123abc \\
  &code_challenge=E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM \\
  &code_challenge_method=S256`}
        />
      </div>
    </div>
  );
}
