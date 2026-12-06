import Reveal from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  accent,
  text,
  align = "left",
  as: Tag = "h2",
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  text?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  const center = align === "center";
  return (
    <Reveal className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <span className="eyebrow">
        <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet to-cyan" />
        {eyebrow}
      </span>
      <Tag className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl">
        {title}{" "}
        {accent && <span className="font-display font-normal italic text-gradient">{accent}</span>}
      </Tag>
      {text && <p className={`mt-5 text-base leading-relaxed text-fog sm:text-lg ${center ? "mx-auto max-w-2xl" : "max-w-2xl"}`}>{text}</p>}
    </Reveal>
  );
}
