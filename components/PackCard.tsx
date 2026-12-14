import { checkoutUrl } from "@/lib/checkout";
import { PRICE, STORE, T, type Lang, type Pack } from "@/lib/content";

export function BuyButton({ pack, lang, className = "" }: { pack: Pack; lang: Lang; className?: string }) {
  const t = T[lang].card;
  const href = checkoutUrl(STORE[lang], pack.id);
  const inner = (
    <>
      <span className="pl-2">{t.buy}</span>
      <span aria-hidden className="grid size-9 place-items-center rounded-full bg-cream text-cocoa transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
        ↗
      </span>
    </>
  );
  const base = `group inline-flex h-12 shrink-0 md:min-w-[124px] items-center justify-between gap-3 rounded-full bg-cherry pl-4 pr-1.5 text-[15px] font-medium text-cream ${className}`;

  if (!href) {
    return (
      <span role="link" aria-disabled="true" title={t.soon} className={`${base} cursor-not-allowed opacity-70`}>
        {inner}
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${t.buy} ${pack.name}`} className={`${base} transition-colors hover:bg-cherry-dark`}>
      {inner}
    </a>
  );
}

/** Glass card that sits on a pack photo: meta, name + Buy, price line. */
export function PackCard({ pack, lang, compact = false }: { pack: Pack; lang: Lang; compact?: boolean }) {
  const t = T[lang].card;
  const dark = pack.tone === "dark";
  return (
    <div className={`${dark ? "glass-dark text-cream" : "glass text-cocoa"} relative z-10 w-full max-w-[340px] rounded-[22px] px-[22px] py-[18px]`}>
      <p className={`font-mono text-[11px] uppercase tracking-[0.08em] ${dark ? "text-cream/70" : "text-cocoa-700"}`}>{t.meta(pack.presets.length)}</p>
      <div className="mt-2 flex items-center justify-between gap-4">
        <h3 className={`font-serif leading-none ${compact ? "text-4xl" : "text-[44px]"}`}>{pack.name}</h3>
        <BuyButton pack={pack} lang={lang} />
      </div>
      <p className="mt-2 flex items-baseline gap-2">
        <span className="text-[22px] font-semibold tracking-tight">{PRICE[lang]}</span>
        <span className={`text-[13px] md:text-sm ${dark ? "text-cream/70" : "text-muted"}`}>{t.note}</span>
      </p>
    </div>
  );
}
