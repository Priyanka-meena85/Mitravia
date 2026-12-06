"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Send } from "lucide-react";

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** "Good evening from Jaipur · 9:41 PM" — rendered after mount so it never mismatches the server HTML. */
export function Greeting() {
  const [now, setNow] = useState<{ text: string; time: string; emoji: string } | null>(null);

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const parts = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Asia/Kolkata" }).formatToParts(d);
      const hour24 = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hour12: false, timeZone: "Asia/Kolkata" }).format(d)) % 24;
      const time = parts.filter((p) => p.type !== "literal" || p.value.trim()).map((p) => p.value).join("").replace(/\s+/g, " ");
      const [text, emoji] = hour24 < 5 ? ["Burning the midnight oil", "🌙"] : hour24 < 12 ? ["Good morning", "☀️"] : hour24 < 17 ? ["Good afternoon", "🌤️"] : hour24 < 21 ? ["Good evening", "🌆"] : ["Good night", "🌙"];
      setNow({ text, time, emoji });
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="eyebrow !normal-case !tracking-[0.04em]">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-violet opacity-70" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-violet" />
      </span>
      {now ? (
        <>
          <span className="text-[12px] text-white/90">{now.text} from Jaipur {now.emoji}</span>
          <span className="text-[12px] text-fog">· {now.time} IST</span>
        </>
      ) : (
        <span className="text-[12px] text-white/90">Hello from Jaipur 👋</span>
      )}
    </span>
  );
}

/** Types out each phrase, pauses, deletes, moves on. Shows the first phrase statically for reduced-motion users. */
export function Typewriter({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const [n, setN] = useState(words[0].length);
  const [deleting, setDeleting] = useState(true);
  const [still, setStill] = useState(true);

  useEffect(() => {
    setStill(reduced());
  }, []);

  useEffect(() => {
    if (still) return;
    const word = words[i];
    let t: ReturnType<typeof setTimeout>;
    if (!deleting && n === word.length) t = setTimeout(() => setDeleting(true), 1700);
    else if (deleting && n === 0) {
      t = setTimeout(() => {
        setDeleting(false);
        setI((x) => (x + 1) % words.length);
      }, 250);
    } else t = setTimeout(() => setN((x) => x + (deleting ? -1 : 1)), deleting ? 35 : 70);
    return () => clearTimeout(t);
  }, [n, deleting, i, words, still]);

  return (
    <span className="whitespace-nowrap">
      <span className="font-display italic text-gradient">{words[i].slice(0, n)}</span>
      <span aria-hidden className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[0.18em] animate-blink bg-violet" />
    </span>
  );
}

type Msg = { from: "me" | "you"; text: string };
const script: Msg[] = [
  { from: "you", text: "Hi! I have an idea for our clinic, but we need our own booking flow 🏥" },
  { from: "me", text: "Namaste! 🙏 We can customize AroClin or build a new portal from scratch. The first step is understanding your workflow." },
  { from: "you", text: "Sounds perfect. What happens next?" },
  { from: "me", text: "A free 30-minute chat. No jargon, promise ✌️" },
];

function Typing() {
  return (
    <div className="flex w-fit items-center gap-1 rounded-2xl rounded-bl-md bg-white/[0.08] px-4 py-3" aria-label="Priyanka is typing">
      {[0, 1, 2].map((d) => (
        <span key={d} className="h-1.5 w-1.5 animate-bob rounded-full bg-fog" style={{ animationDelay: `${d * 0.15}s` }} />
      ))}
    </div>
  );
}

/** A sample first conversation — an illustration of how a project starts, not a real message log. */
export function HeroChat() {
  const [shown, setShown] = useState(0);
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    if (reduced()) {
      setShown(script.length);
      return;
    }
    const timers: ReturnType<typeof setTimeout>[] = [];
    let t = 900;
    script.forEach((m, idx) => {
      if (m.from === "me") {
        timers.push(setTimeout(() => setTyping(true), t));
        t += 1300;
      }
      timers.push(
        setTimeout(() => {
          setTyping(false);
          setShown(idx + 1);
        }, t)
      );
      t += 1100;
    });
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="relative w-full max-w-[360px]">
      <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-ink-2/[0.94] shadow-[0_40px_90px_-30px_rgba(91,61,214,0.55)] backdrop-blur-xl">
        <div className="flex items-center gap-3 border-b border-white/[0.08] px-5 py-4">
          <span className="relative grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-violet to-cyan font-display text-lg italic" style={{ color: "#fff" }}>
            PM
            <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-ink-2 bg-cyan" />
          </span>
          <div className="leading-tight">
            <p className="text-sm font-semibold text-white">Priyanka Meena</p>
            <p className="text-xs text-fog">Founder · replies within a day</p>
          </div>
        </div>

        <div className="flex min-h-[290px] flex-col justify-end gap-2.5 px-4 py-5" aria-live="polite">
          <AnimatePresence initial={false}>
            {script.slice(0, shown).map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 380, damping: 28 }}
                className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[13px] leading-snug ${
                  m.from === "you" ? "ml-auto rounded-br-md bg-gradient-to-br from-violet to-iris" : "rounded-bl-md bg-white/[0.08] text-white"
                }`}
                style={m.from === "you" ? { color: "#fff" } : undefined}
              >
                {m.text}
              </motion.div>
            ))}
            {typing && (
              <motion.div key="typing" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <Typing />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <Link href="/book-demo" className="m-3 mt-0 flex items-center justify-between rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-5 pr-1.5 text-sm text-fog transition hover:border-violet/50">
          Tell me your idea…
          <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-violet to-iris" style={{ color: "#fff" }}>
            <Send className="h-4 w-4" />
          </span>
        </Link>
      </div>
      <p className="hand mt-3 text-center text-xl text-fog">a typical first conversation ↑</p>
    </div>
  );
}

/** Hand-drawn underline that draws itself. */
export function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 18" preserveAspectRatio="none" aria-hidden className={`pointer-events-none absolute left-0 w-full ${className}`}>
      <defs>
        <linearGradient id="sq" x1="0" x2="1">
          <stop offset="0" stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <path
        d="M3 11 C 30 2, 55 17, 85 9 S 140 3, 170 10 S 235 16, 297 6"
        fill="none"
        stroke="url(#sq)"
        strokeWidth="4"
        strokeLinecap="round"
        pathLength={1}
        style={{ strokeDasharray: 1, strokeDashoffset: 1, animation: "draw 1.1s 0.9s ease-out forwards" }}
      />
    </svg>
  );
}
