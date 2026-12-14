export function PkceFlowDiagram() {
  const steps = [
    {
      num: "01",
      actor: "Client → Gateway",
      title: "Chuyển hướng đăng nhập",
      desc: "Sinh code_verifier và băm SHA-256 tạo code_challenge, chuyển hướng người dùng tới /oauth/authorize.",
    },
    {
      num: "02",
      actor: "VNTEZ IAM",
      title: "Cấp Authorization Code",
      desc: "Xác thực người dùng một chạm, trả về mã code qua URL redirect (hết hạn sau 5 phút, chỉ dùng 1 lần).",
    },
    {
      num: "03",
      actor: "App → Gateway",
      title: "Đổi mã lấy Token",
      desc: "Gửi POST tới /oauth/token cùng code và code_verifier để nhận JWT Access Token.",
    },
    {
      num: "04",
      actor: "Resource API",
      title: "Lấy hồ sơ tài khoản",
      desc: "Đính kèm Bearer token gửi GET tới /oauth/userinfo để nhận sub, email, name và permissions.",
    },
  ];

  return (
    <section id="flow" className="scroll-mt-18 space-y-6">
      <div className="space-y-1.5">
        <p className="font-mono text-xs text-muted-foreground">
          RFC 7636 &amp; RFC 6749
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-foreground">
          1. Sơ đồ Luồng Xác thực OAuth 2.0 PKCE
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
          Quy trình ủy quyền 4 bước sử dụng mã bảo vệ động (Proof Key for Code
          Exchange) thay thế hoàn toàn secret tĩnh ở máy khách, triệt tiêu nguy
          cơ bị đánh chặn mã ủy quyền.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border rounded-2xl bg-card">
        {steps.map((step) => (
          <div key={step.num} className="p-5 sm:p-6 space-y-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="font-display text-xl font-semibold text-muted-foreground/70 tabular-nums">
                {step.num}
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">
                {step.actor}
              </span>
            </div>
            <h3 className="font-display text-sm font-semibold text-foreground">
              {step.title}
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
