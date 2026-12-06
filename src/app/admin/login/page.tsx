import type { Metadata } from "next";
import LoginForm from "./LoginForm";
import { adminConfigured } from "@/lib/auth";

export const metadata: Metadata = { title: "Sign in" };
export const dynamic = "force-dynamic";

export default function LoginPage() {
  return <LoginForm configured={adminConfigured()} />;
}
