import { redirect } from "next/navigation";

const DOCS_IAM_URL =
  process.env.NEXT_PUBLIC_DOCS_URL ||
  "https://vntez-docs.vercel.app/en/docs/cloud/vntez-iam";

export default function DevelopersPage() {
  redirect(DOCS_IAM_URL);
}
