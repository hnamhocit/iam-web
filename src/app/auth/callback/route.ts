import { NextResponse } from "next/server";
import { safeReturnTo, getNavigationOrigin } from "@/lib/redirect";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const searchParams = requestUrl.searchParams;
  const code = searchParams.get("code");
  const errorParam = searchParams.get("error");
  const errorDescription = searchParams.get("error_description");
  const returnTo = safeReturnTo(searchParams.get("redirect_url"));

  const origin = getNavigationOrigin();

  // 1. Kiểm tra nếu chính OAuth provider hoặc Supabase trả về lỗi
  if (errorParam) {
    const desc = errorDescription || errorParam;
    return NextResponse.redirect(
      `${origin}/login?error=oauth_error&error_description=${encodeURIComponent(desc)}`,
    );
  }

  // 2. Trao đổi Auth Code lấy phiên làm việc (Session)
  if (code) {
    const supabase = await createClient(request);
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      // internal path ("/terms") -> prepend origin; absolute ("https://pomoduo…") -> dùng nguyên; nếu không có -> trực tiếp về VNTEZ Portal
      const target = returnTo
        ? returnTo.startsWith("/")
          ? `${origin}${returnTo}`
          : returnTo
        : "https://vntez.vercel.app";
      return NextResponse.redirect(target);
    }

    return NextResponse.redirect(
      `${origin}/login?error=auth_failed&error_description=${encodeURIComponent(error.message)}`,
    );
  }

  // 3. Không có code và cũng không có error
  return NextResponse.redirect(
    `${origin}/login?error=no_code&error_description=${encodeURIComponent("Không nhận được mã xác thực (code) từ dịch vụ OAuth.")}`,
  );
}
