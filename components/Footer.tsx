import Link from "next/link";
import { PACKS, PACK_IDS, SOCIAL, T, type Lang } from "@/lib/content";

export function Footer({ lang }: { lang: Lang }) {
  const t = T[lang].footer;
  const social: [string, string][] = [
    ["Instagram", SOCIAL.instagram],
    ["Threads", SOCIAL.threads],
    ["Email", SOCIAL.email && `mailto:${SOCIAL.email}`],
  ];
  const col = "flex flex-col items-start gap-0.5 text-sm text-cream/75";
  return (
    <footer id="contact" className="bg-cocoa px-5 pb-8 pt-12 text-cream md:px-12 md:pt-16">
      <p className="max-w-3xl border-b border-white/10 pb-8 text-sm text-cream/60">{t.note}</p>
      <div className="grid gap-10 py-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <p className="font-serif text-[44px] leading-none">Desserie</p>
          <p className="mt-3 text-sm text-cream/60">{t.tagline}</p>
        </div>
        <div className={col}>
          <p className="eyebrow !text-cream/50">{t.presets}</p>
          {PACK_IDS.map((id) => (
            <Link key={id} href={`/${lang}/${id}`} className="py-1.5 hover:text-cream">
              {PACKS[id].name}
            </Link>
          ))}
        </div>
        <div className={col}>
          <p className="eyebrow !text-cream/50">{t.help}</p>
          {["how", "faq", "contact"].map((id, i) => (
            <a key={id} href={`/${lang}#${id}`} className="py-1.5 hover:text-cream">
              {t.helpLinks[i]}
            </a>
          ))}
        </div>
        <div className={col}>
          <p className="eyebrow !text-cream/50">{t.follow}</p>
          {social.map(([label, href]) =>
            href ? (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="py-1.5 hover:text-cream">
                {label}
              </a>
            ) : (
              <span key={label}>{label}</span>
            ),
          )}
        </div>
      </div>
      <div className="flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-cream/50 md:flex-row">
        <p>{t.copy}</p>
        <p>{t.locale}</p>
      </div>
    </footer>
  );
}
