"use client";

import { useMemo, useRef } from "react";
import dynamic from "next/dynamic";
import "jodit/es2021/jodit.min.css";

const JoditEditor = dynamic(() => import("jodit-react"), {
  ssr: false,
  loading: () => <div className="h-[560px] animate-pulse rounded-2xl border border-white/10 bg-white/[0.03]" />,
});

type UploadAnswer = { success: boolean; time: string; data: { files: string[]; isImages: boolean[]; baseurl: string; messages: string[]; code: number } };

/** Uploads pasted/dropped images to the media library instead of inlining base64. */
async function upload(data: FormData): Promise<UploadAnswer> {
  const files = [...data.values()].filter((v): v is File => v instanceof File);
  const urls: string[] = [];
  const messages: string[] = [];
  for (const file of files) {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/admin/media", { method: "POST", body: fd });
    const json = await res.json().catch(() => ({}));
    if (res.ok) urls.push(json.url);
    else messages.push(json.error || "Upload failed");
  }
  return { success: urls.length > 0, time: new Date().toISOString(), data: { files: urls, isImages: urls.map(() => true), baseurl: "", messages, code: urls.length ? 220 : 400 } };
}

export default function RichEditor({ value, onChange }: { value: string; onChange: (html: string) => void }) {
  const latest = useRef(value);
  const config = useMemo(
    () => ({
      readonly: false,
      theme: "dark",
      height: 560,
      minHeight: 400,
      placeholder: "Start writing your post… Use Heading 2 for sections — they build the table of contents.",
      toolbarAdaptive: false,
      toolbarSticky: true,
      toolbarStickyOffset: 64,
      showCharsCounter: true,
      showWordsCounter: true,
      askBeforePasteHTML: false,
      askBeforePasteFromWord: false,
      defaultActionOnPaste: "insert_clear_html",
      beautifyHTML: false,
      buttons: [
        "paragraph", "bold", "italic", "underline", "strikethrough", "|",
        "brush", "font", "fontsize", "|",
        "left", "center", "right", "justify", "|",
        "ol", "ul", "indent", "outdent", "|",
        "link", "image", "video", "table", "hr", "symbols", "|",
        "superscript", "subscript", "eraser", "copyformat", "|",
        "cut", "copy", "paste", "selectall", "|",
        "undo", "redo", "find", "|",
        "source", "preview", "fullsize", "print",
      ],
      controls: {
        paragraph: {
          list: { p: "Paragraph", h2: "Heading 2", h3: "Heading 3", h4: "Heading 4", blockquote: "Quote", pre: "Code block" },
        },
      },
      uploader: {
        url: "/api/admin/media",
        insertImageAsBase64URI: false,
        imagesExtensions: ["jpg", "jpeg", "png", "gif", "webp", "avif"],
        customUploadFunction: upload,
      },
      link: { openInNewTabCheckbox: true, noFollowCheckbox: true },
      style: { background: "#0b0b14", color: "#e5e5ef" },
    }),
    []
  );

  return (
    <div className="mv-editor overflow-hidden rounded-2xl border border-white/10">
      <JoditEditor
        value={value}
        config={config as never}
        onBlur={(html: string) => {
          latest.current = html;
          onChange(html);
        }}
        onChange={(html: string) => {
          if (html !== latest.current) {
            latest.current = html;
            onChange(html);
          }
        }}
      />
    </div>
  );
}
