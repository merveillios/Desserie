import { Reveal } from "./Reveal";

export function SectionTitle({ eyebrow, title, sub, center = true }: { eyebrow?: string; title: string | string[]; sub?: string; center?: boolean }) {
  return (
    <Reveal className={`mb-10 flex flex-col gap-4 md:mb-14 ${center ? "items-center text-center" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="font-serif text-[44px] leading-[1.02] tracking-[-0.01em] md:text-[72px]">
        {[title].flat().map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h2>
      {sub && <p className="max-w-xl text-muted md:text-lg">{sub}</p>}
    </Reveal>
  );
}
