import { checkoutUrl } from "@/lib/checkout";
import { PRICE, PRICE_WAS, STORE, T, type Lang, type Pack } from "@/lib/content";

export function BuyButton({ pack, lang, className = "" }: { pack: Pack; lang: Lang; className?: string }) {
  const t = T[lang].card;
  const href = checkoutUrl(STORE[lang], pack.id);
  const base = `group inline-flex h-11 shrink-0 items-center justify-between gap-2.5 rounded-full bg-cherry pl-4 pr-1.5 text-sm font-medium text-cream ${className}`;
  const arrow = (
    <span aria-hidden className="grid size-8 place-items-center rounded-full bg-cream text-cocoa transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
      ↗
    </span>
  );

  // No checkout link yet: say so on the button instead of a dead "Buy" that looks broken.
  if (!href) {
    return (
      <span role="link" aria-disabled="true" className={`${base} cursor-not-allowed opacity-75`}>
        <span className="pl-1">{t.soon}</span>
        {arrow}
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${t.buy} ${pack.name}`} className={`${base} transition-colors hover:bg-cherry-dark active:scale-[0.97]`}>
      <span className="pl-1">{t.buy}</span>
      {arrow}
    </a>
  );
}

/** Promo price, the struck-through normal price and the saving badge. */
export function Price({ lang, dark = false, big = false }: { lang: Lang; dark?: boolean; big?: boolean }) {
  const t = T[lang].promo;
  return (
    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
      <span className={`${big ? "text-xl" : "text-base"} font-semibold tracking-tight`}>{PRICE[lang]}</span>
      <s className={`text-sm ${dark ? "text-cream/60" : "text-muted"}`}>
        <span className="sr-only">{t.was} </span>
        {PRICE_WAS[lang]}
      </s>
      <span className="rounded-full bg-cherry px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-cream">{t.off}</span>
    </span>
  );
}

/** Glass card that sits on a pack photo: meta, name + Buy, price line. */
export function PackCard({ pack, lang }: { pack: Pack; lang: Lang }) {
  const t = T[lang].card;
  const dark = pack.tone === "dark";
  return (
    <div className={`${dark ? "glass-dark text-cream" : "glass text-cocoa"} relative z-10 w-full max-w-[320px] rounded-[18px] px-4 py-3.5 md:px-5 md:py-4`}>
      <p className={`font-mono text-[11px] uppercase tracking-[0.08em] ${dark ? "text-cream/75" : "text-cocoa-700"}`}>{t.meta(pack.presets.length)}</p>
      <div className="mt-1.5 flex items-center justify-between gap-3">
        <h3 className="font-serif text-[30px] leading-none md:text-[34px]">{pack.name}</h3>
        <BuyButton pack={pack} lang={lang} />
      </div>
      <div className="mt-2">
        <Price lang={lang} dark={dark} />
      </div>
    </div>
  );
}
