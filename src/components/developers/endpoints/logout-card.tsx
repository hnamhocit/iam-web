"use client";

import { Check, Copy } from "lucide-react";
import { CodeHighlighter } from "../code-highlighter";
import { CANONICAL_GATEWAY_URL } from "../developer-hub-data";

interface Props {
  copiedKey: string | null;
  onCopy: (text: string, key: string) => void;
  gatewayUrl?: string;
}

export function LogoutEndpointCard({
  copiedKey,
  onCopy,
  gatewayUrl = CANONICAL_GATEWAY_URL,
}: Props) {
  const curlCmd = `# 1. Đăng xuất bằng trình duyệt (Chuyển hướng người dùng)
${gatewayUrl}/auth/logout?redirect_url=https://your-app.com/login

# 2. Hoặc gọi bằng cURL / Fetch API (POST JSON)
curl -X POST "${gatewayUrl}/auth/logout" \\
  -H "Content-Type: application/json" \\
  -d '{
    "redirect_url": "https://your-app.com/login"
  }'`;

  const responseJson = `{
  "ok": true,
  "message": "Đăng xuất thành công",
  "redirect_url": "https://your-app.com/login"
}`;

  return (
    <div
      id="ep-logout"
      className="scroll-mt-18 pt-6 border-t border-border space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs font-medium text-muted-foreground">
            GET / POST
          </span>
          <h3 className="font-mono text-base sm:text-lg font-semibold text-foreground">
            /auth/logout{" "}
            <span className="text-muted-foreground text-xs font-normal font-sans">
              (hoặc /oauth/logout)
            </span>
          </h3>
        </div>

        <button
          type="button"
          onClick={() => onCopy(curlCmd, "ep5")}
          className="inline-flex items-center gap-1.5 rounded-full bg-secondary hover:bg-accent px-3 py-1 text-xs font-medium text-secondary-foreground transition-colors cursor-pointer"
        >
          {copiedKey === "ep5" ? (
            <Check className="h-3 w-3 text-success" />
          ) : (
            <Copy className="h-3 w-3" />
          )}
          <span>{copiedKey === "ep5" ? "Đã sao chép" : "Sao chép lệnh"}</span>
        </button>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed">
        Đăng xuất tập trung đồng bộ (RP-Initiated Logout). Ứng dụng vệ tinh{" "}
        <strong className="font-medium text-foreground">không cần</strong> gọi
        Supabase trực tiếp; chỉ cần chuyển hướng hoặc gọi tới{" "}
        <code className="font-mono text-xs text-foreground">/auth/logout</code>{" "}
        kèm{" "}
        <code className="font-mono text-xs text-foreground">redirect_url</code>{" "}
        (hoặc{" "}
        <code className="font-mono text-xs text-foreground">
          post_logout_redirect_uri
        </code>
        ) để xóa sạch cookie SSO.
      </p>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-border bg-surface-code p-4 sm:p-5 space-y-2.5 overflow-x-auto">
          <div className="font-mono text-[11px] text-surface-code-muted">
            Request Logout (cURL / HTTP)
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
