import { createClient } from "../supabase/server";
import { supabaseAdmin } from "../supabase/admin";
import { hasGlobalAdminMembership } from "./admin";
export async function requireGlobalAdmin() {
  const client = await createClient();
  const { data, error } = await client.auth.getUser();
  if (error || !data.user || !await hasGlobalAdminMembership(supabaseAdmin, data.user)) {
    throw new Error("Verified global administrator membership required");
  }
  return data.user;
}
