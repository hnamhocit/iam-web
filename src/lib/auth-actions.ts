"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { safeReturnTo, getNavigationOrigin } from "@/lib/redirect";
import { createClient } from "@/lib/supabase/server";

type Provider = "github" | "google" | "facebook";

export async function signInWithOAuth(provider: Provider, returnTo?: string) {
  const supabase = await createClient();

  const siteUrl = getNavigationOrigin();

  const safe = safeReturnTo(returnTo); // sanitize lần giữa (client có thể bị sửa)
  const cb = new URL(`${siteUrl}/auth/callback`);
  if (safe) cb.searchParams.set("redirect_url", safe);

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: cb.toString(),
      queryParams:
        provider === "google" ? { prompt: "select_account" } : undefined,
    },
  });

  if (error) throw new Error(error.message);

  // Trả về url OAuth thay vì ném ngoại lệ NEXT_REDIRECT
  return { url: data?.url ?? null };
}

export async function signOut(returnTo?: string) {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  const safe = safeReturnTo(returnTo);
  if (safe) {
    redirect(safe);
  }
  redirect("/login");
}
