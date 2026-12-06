import type { Metadata } from "next";
import PostEditor from "@/components/admin/PostEditor";

export const metadata: Metadata = { title: "Add post" };

export default function NewPostPage() {
  return <PostEditor />;
}
