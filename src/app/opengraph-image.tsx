import { ogImage, ogSize } from "@/lib/og";

export const alt = "Mitravya — Next.js & Node.js product engineering studio";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({ eyebrow: "Product engineering studio", title: "We engineer web products that grow your business." });
}
