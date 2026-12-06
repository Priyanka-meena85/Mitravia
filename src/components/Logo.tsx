export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 40 40" className="h-8 w-8" aria-hidden>
        <defs>
          <linearGradient id="lg-m" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#c4b5fd" />
            <stop offset=".55" stopColor="#8b5cf6" />
            <stop offset="1" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="38" height="38" rx="11" fill="#0d0d18" stroke="url(#lg-m)" strokeOpacity=".6" />
        <path d="M10 28V12l10 11 10-11v16" fill="none" stroke="url(#lg-m)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="20" cy="30" r="1.8" fill="#e9c46a" />
      </svg>
      <span className="text-[1.15rem] font-semibold tracking-tight text-white">
        Mitravia<span className="text-violet">.</span>
      </span>
    </span>
  );
}
