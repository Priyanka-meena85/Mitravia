import { redirect } from "next/navigation";
import AdminShell from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/admin-api";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  if (!(await requireAdmin())) redirect("/admin/login");
  return <AdminShell storage={process.env.MONGODB_URI ? "mongodb" : "local"}>{children}</AdminShell>;
}
