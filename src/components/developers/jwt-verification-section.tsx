"use client";

import { Check, Copy, FileKey2, Server, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CodeHighlighter } from "./code-highlighter";
import { CANONICAL_GATEWAY_URL } from "./developer-hub-data";

export function JwtVerificationSection({
  gatewayUrl = CANONICAL_GATEWAY_URL,
}: {
  gatewayUrl?: string;
}) {
  const [copied, setCopied] = useState(false);

  const localVerifySnippet = `import { createRemoteJWKSet, jwtVerify } from "jose";

const JWKS = createRemoteJWKSet(
  new URL("${gatewayUrl}/.well-known/jwks.json")
);

export async function verifyVntezToken(token: string, appId: string) {
  const { payload } = await jwtVerify(token, JWKS, {
    issuer: "${gatewayUrl}",
    audience: appId,
  });

  // payload: { sub, aud, app_id, iss, exp, email, name, avatar }
  return payload;
}`;

  const copySnippet = () => {
    navigator.clipboard.writeText(localVerifySnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="jwt-verify"
      className="scroll-mt-24 rounded-2xl border border-border bg-card p-6 sm:p-8 space-y-6 shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-border/60">
        <div className="flex items-center gap-3">
          <FileKey2 className="size-5 text-primary" />
          <h2 className="font-display text-xl sm:text-2xl font-bold text-foreground">
            2. Xác thực JWT &amp; Verify Local (JWKS)
          </h2>
        </div>
        <Badge variant="outline" className="font-mono text-xs font-semibold">
          RS256 · /.well-known/jwks.json
        </Badge>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed">
        Access Token do VNTEZ IAM cấp là chuẩn{" "}
        <strong className="text-foreground">JWT (JSON Web Token)</strong> chứa
        các claim định danh (<code className="font-mono text-xs">sub</code>,{" "}
        <code className="font-mono text-xs">iss</code>,{" "}
        <code className="font-mono text-xs">aud</code>,{" "}
        <code className="font-mono text-xs">exp</code>,{" "}
        <code className="font-mono text-xs">email</code>). Tùy nhu cầu của ứng
        dụng vệ tinh, bạn có 2 cách xác thực:
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-xl border border-border/70 bg-muted/25 p-4 space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-foreground">
            <ShieldCheck className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>Cách 1: Verify Local qua JWKS (Khuyến nghị cho API)</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Backend tự tải Public Key từ{" "}
            <code className="font-mono text-foreground">
              /.well-known/jwks.json
            </code>{" "}
            (cache tự động) và xác minh chữ ký RS256 ngay tại server mà{" "}
            <strong className="text-foreground">
              không cần gọi mạng tới IAM
            </strong>{" "}
            trên mỗi request.
          </p>
        </div>

        <div className="rounded-xl border border-border/70 bg-muted/25 p-4 space-y-2">
          <div className="flex items-center gap-2 text-sm font-bold text-foreground">
            <Server className="h-4 w-4 text-sky-500 shrink-0" />
            <span>Cách 2: Gọi /oauth/userinfo (Khi cần RBAC Realtime)</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Gửi Bearer token tới{" "}
            <code className="font-mono text-foreground">/oauth/userinfo</code>{" "}
            khi cần kiểm tra trạng thái tài khoản tức thời hoặc lấy{" "}
            <code className="font-mono text-xs">roles</code> /{" "}
            <code className="font-mono text-xs">permissions</code> mới nhất theo
            từng app.
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono font-semibold text-muted-foreground">
            Ví dụ Verify Local với thư viện jose (Node / Edge / Bun)
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={copySnippet}
            className="h-7 gap-1.5 text-xs"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-500" />
                <span className="text-emerald-500">Đã sao chép</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Sao chép</span>
              </>
            )}
          </Button>
        </div>

        <div className="rounded-xl bg-[#080d16] border border-white/[0.08] p-4 sm:p-5 overflow-x-auto">
          <CodeHighlighter language="ts" code={localVerifySnippet} />
        </div>
      </div>

      <p className="text-xs text-muted-foreground leading-relaxed">
        <strong className="text-foreground">Lưu ý môi trường:</strong>{" "}
        <code className="font-mono">/.well-known/jwks.json</code> trả về public
        key khi IAM cấu hình ký bất đối xứng{" "}
        <code className="font-mono">RS256</code> (khuyến nghị). Nếu môi trường
        chỉ cấu hình secret đối xứng <code className="font-mono">HS256</code>,{" "}
        <code className="font-mono">keys</code> sẽ rỗng và ứng dụng nên xác thực
        qua <code className="font-mono">/oauth/userinfo</code>.
      </p>
    </section>
  );
}
