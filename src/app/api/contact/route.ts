import { NextResponse } from "next/server";

const FIELDS = ["name", "email", "company", "phone", "service", "budget", "date", "slot", "message", "type"] as const;
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (typeof body.website === "string" && body.website.length > 0) return NextResponse.json({ ok: true });

  const data: Record<string, string> = {};
  for (const f of FIELDS) {
    const v = body[f];
    if (typeof v === "string" && v.trim()) data[f] = v.trim().slice(0, 3000);
  }

  if (!data.name || !data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return NextResponse.json({ ok: false, error: "Please enter your name and a valid email." }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    // No email provider configured — tell the client to fall back to the visitor's mail app.
    return NextResponse.json({ ok: false, fallback: true }, { status: 200 });
  }

  const isDemo = data.type === "demo";
  const rows = Object.entries(data)
    .filter(([k]) => k !== "type")
    .map(([k, v]) => `<tr><td style="padding:6px 12px;color:#666;text-transform:capitalize">${esc(k)}</td><td style="padding:6px 12px">${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
    .join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Mitravia <onboarding@resend.dev>",
      to: [to],
      reply_to: data.email,
      subject: `${isDemo ? "New demo booking" : "New enquiry"} — ${data.name}${data.company ? ` (${data.company})` : ""}`,
      html: `<h2>${isDemo ? "Demo booking request" : "Website enquiry"}</h2><table>${rows}</table>`,
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ ok: false, fallback: true }, { status: 200 });
  }
  return NextResponse.json({ ok: true });
}
