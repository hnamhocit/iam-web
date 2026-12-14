"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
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
      className="scroll-mt-18 pt-8 border-t border-border space-y-6"
    >
      <div className="space-y-1.5">
        <p className="font-mono text-xs text-muted-foreground">
          RS256 · /.well-known/jwks.json
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-foreground">
          2. Xác thực JWT &amp; Verify Local (JWKS)
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
          Access Token do VNTEZ IAM cấp là chuẩn{" "}
          <strong className="font-medium text-foreground">JWT</strong> chứa các
          claim định danh (<code className="font-mono text-xs">sub</code>,{" "}
          <code className="font-mono text-xs">iss</code>,{" "}
          <code className="font-mono text-xs">aud</code>,{" "}
          <code className="font-mono text-xs">exp</code>,{" "}
          <code className="font-mono text-xs">email</code>). Tùy nhu cầu, bạn có
          2 cách xác thực:
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-card p-6 space-y-2">
          <h3 className="font-display text-sm font-semibold text-foreground">
            Cách 1: Verify Local qua JWKS (Khuyến nghị cho API)
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Backend tự tải Public Key từ{" "}
            <code className="font-mono text-foreground">
              /.well-known/jwks.json
            </code>{" "}
            và xác minh chữ ký <code className="font-mono">RS256</code> ngay tại
            server mà{" "}
            <strong className="font-medium text-foreground">
              không cần gọi mạng tới IAM
            </strong>{" "}
            trên mỗi request.
          </p>
        </div>

        <div className="rounded-2xl bg-card p-6 space-y-2">
          <h3 className="font-display text-sm font-semibold text-foreground">
            Cách 2: Gọi /oauth/userinfo (Khi cần RBAC Realtime)
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Gửi Bearer token tới{" "}
            <code className="font-mono text-foreground">/oauth/userinfo</code>{" "}
            khi cần kiểm tra trạng thái tài khoản tức thời hoặc lấy{" "}
            <code className="font-mono">roles</code> /{" "}
            <code className="font-mono">permissions</code> mới nhất theo từng
            app.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-surface-code overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/[0.08] px-4 sm:px-5 py-2.5">
          <span className="font-mono text-xs text-surface-code-muted">
            verify-local.ts (jose · Node / Edge / Bun)
          </span>
          <button
            type="button"
            onClick={copySnippet}
            className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/15 px-3 py-1 text-xs font-medium text-surface-code-foreground transition-colors cursor-pointer"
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

        <div className="p-4 sm:p-5 overflow-x-auto">
          <CodeHighlighter language="ts" code={localVerifySnippet} />
        </div>
      </div>

      <p className="text-xs text-muted-foreground leading-relaxed">
        <strong className="font-medium text-foreground">
          Lưu ý môi trường:
        </strong>{" "}
        <code className="font-mono">/.well-known/jwks.json</code> trả về public
        key khi IAM cấu hình ký bất đối xứng{" "}
        <code className="font-mono">RS256</code>. Nếu môi trường chỉ cấu hình
        secret đối xứng <code className="font-mono">HS256</code>,{" "}
        <code className="font-mono">keys</code> sẽ rỗng và ứng dụng nên xác thực
        qua <code className="font-mono">/oauth/userinfo</code>.
      </p>
    </section>
  );
}
