"use client";

import { Check, Copy } from "lucide-react";
import { CodeHighlighter } from "../code-highlighter";
import { CANONICAL_GATEWAY_URL } from "../developer-hub-data";

interface Props {
  copiedKey: string | null;
  onCopy: (text: string, key: string) => void;
  gatewayUrl?: string;
}

export function UserinfoEndpointCard({
  copiedKey,
  onCopy,
  gatewayUrl = CANONICAL_GATEWAY_URL,
}: Props) {
  const curlCmd = `curl -X GET "${gatewayUrl}/oauth/userinfo" \\
  -H "Authorization: Bearer <access_token>"`;

  const profileJson = `{
  "sub": "usr_94e21a8c-7f5b-42b1",
  "email": "developer@vntez.com",
  "email_verified": true,
  "name": "Hoàng Nam",
  "avatar": "https://avatars.githubusercontent.com/u/102873",
  "picture": "https://avatars.githubusercontent.com/u/102873",
  "app_id": "solotype",
  "roles": [],
  "permissions": []
}`;

  return (
    <div
      id="ep-userinfo"
      className="scroll-mt-18 pt-6 border-t border-border space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs font-medium text-muted-foreground">
            GET
          </span>
          <h3 className="font-mono text-base sm:text-lg font-semibold text-foreground">
            /oauth/userinfo
          </h3>
        </div>

        <button
          type="button"
          onClick={() => onCopy(curlCmd, "ep3")}
          className="inline-flex items-center gap-1.5 rounded-full bg-secondary hover:bg-accent px-3 py-1 text-xs font-medium text-secondary-foreground transition-colors cursor-pointer"
        >
          {copiedKey === "ep3" ? (
            <Check className="h-3 w-3 text-success" />
          ) : (
            <Copy className="h-3 w-3" />
          )}
          <span>{copiedKey === "ep3" ? "Đã sao chép" : "Sao chép cURL"}</span>
        </button>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed">
        Truy vấn thông tin định danh và quyền hạn của user trong ứng dụng gắn
        với claim <code className="font-mono text-xs text-foreground">aud</code>{" "}
        của access token. Nếu truyền thêm query{" "}
        <code className="font-mono text-xs">?app_id=&lt;appId&gt;</code> hoặc
        header <code className="font-mono text-xs">X-App-Id</code>, giá trị phải
        khớp với <code className="font-mono text-xs">aud</code> của token.
      </p>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-border bg-surface-code p-4 sm:p-5 space-y-2.5 overflow-x-auto">
          <div className="font-mono text-[11px] text-surface-code-muted">
            Request cURL (GET)
          </div>
          <CodeHighlighter code={curlCmd} language="curl" />
        </div>

        <div className="rounded-2xl border border-border bg-surface-code p-4 sm:p-5 space-y-2.5 overflow-x-auto">
          <div className="font-mono text-[11px] text-success">
            Profile &amp; Scoped RBAC (200 OK)
          </div>
          <CodeHighlighter code={profileJson} language="json" />
        </div>
      </div>
    </div>
  );
}
