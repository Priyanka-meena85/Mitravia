/* eslint-disable @next/next/no-img-element */
type LogoProps = {
  className?: string;
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
};

/** Official Mitravya artwork (transparent PNGs in /public/brand). The wordmark ships in a white
 *  version for dark surfaces and an ink version for light surfaces; CSS picks one per theme. */
const sizes = {
  sm: { mark: "h-8", word: "h-[1.15rem]" },
  md: { mark: "h-10", word: "h-[1.4rem]" },
  lg: { mark: "h-12", word: "h-[1.75rem]" },
};

export default function Logo({ className = "", size = "sm", showTagline = false }: LogoProps) {
  const s = sizes[size];
  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`}>
      <img src="/brand/mark.webp" alt="" width={739} height={365} decoding="async" className={`${s.mark} w-auto shrink-0 object-contain`} />
      <span className="flex flex-col leading-none">
        <span role="img" aria-label="Mitravya" className="block">
          <img src="/brand/wordmark.webp" alt="" width={1026} height={181} decoding="async" className={`logo-word-dark ${s.word} w-auto object-contain`} />
          <img src="/brand/wordmark-ink.webp" alt="" width={1026} height={181} decoding="async" className={`logo-word-light ${s.word} w-auto object-contain`} />
        </span>
        {showTagline && (
          <span className="mt-1.5 flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.26em] text-fog">
            <span>Build</span>
            <span className="h-1 w-1 rounded-full bg-violet" />
            <span>Automate</span>
            <span className="h-1 w-1 rounded-full bg-cyan" />
            <span>Innovate</span>
          </span>
        )}
      </span>
    </span>
  );
}
