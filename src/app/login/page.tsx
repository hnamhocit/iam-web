import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { LoginContent } from "@/components/login-content";
import { safeReturnTo } from "@/lib/redirect";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Đăng nhập",
  description:
    "Đăng nhập một lần an toàn vào VNTEZ IAM bằng Google, GitHub hoặc Facebook để truy cập toàn bộ hệ sinh thái VNTEZ Cloud.",
  alternates: {
    canonical: "/login",
  },
  openGraph: {
    title: "Đăng nhập | VNTEZ IAM",
    description:
      "Đăng nhập một lần an toàn vào VNTEZ IAM bằng Google, GitHub hoặc Facebook.",
    url: "/login",
  },
  twitter: {
    card: "summary_large_image",
    title: "Đăng nhập | VNTEZ IAM",
    description:
      "Đăng nhập một lần an toàn vào VNTEZ IAM bằng Google, GitHub hoặc Facebook.",
  },
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect_url?: string; prompt?: string }>;
}) {
  await connection();
  const params = await searchParams;
  const forceReauth =
    params.prompt === "login" || params.prompt === "select_account";

  if (!forceReauth) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    // Nếu người dùng đã đăng nhập sẵn và không yêu cầu đổi tài khoản
    if (user) {
      const returnTo = safeReturnTo(params.redirect_url);
      if (returnTo) {
        redirect(returnTo);
      }
      redirect("/");
    }
  }

  return <LoginContent />;
}
