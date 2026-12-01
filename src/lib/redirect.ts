import { navigationOrigin, safeNavigationTarget } from "./security/navigation";
export function getNavigationOrigin(): string {
  return navigationOrigin(process.env.NEXT_PUBLIC_SITE_URL);
}
export function safeReturnTo(raw: string | null | undefined): string | null {
  return safeNavigationTarget(raw, process.env.NEXT_PUBLIC_SITE_URL, process.env.NEXT_PUBLIC_IAM_ALLOWED_RETURN_URLS);
}
