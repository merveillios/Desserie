import { checkoutUrl } from "@/lib/checkout";
import { PRICE, PRICE_WAS, STORE, T, type Lang, type Pack } from "@/lib/content";

export function BuyButton({ pack, lang, className = "" }: { pack: Pack; lang: Lang; className?: string }) {
  const t = T[lang].card;
  const href = checkoutUrl(STORE[lang], pack.id);
  const base = `pointer-events-auto group inline-flex h-11 shrink-0 items-center justify-between gap-2.5 rounded-full bg-cherry pl-4 pr-1.5 text-sm font-medium text-cream ${className}`;
  const arrow = (
    <span aria-hidden className="grid size-8 place-items-center rounded-full bg-cream text-cocoa transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
      ↗
    </span>
  );

  // No checkout link yet: the button stays inert; the tooltip says why.
  if (!href) {
    return (
      <span role="link" aria-disabled="true" title={t.soon} className={`${base} cursor-not-allowed`}>
        <span className="pl-1">{t.buy}</span>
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
      <Badge lang={lang} />
    </span>
  );
}

export const Badge = ({ lang }: { lang: Lang }) => (
  <span className="shrink-0 rounded-full bg-cherry px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-cream shadow-[0_4px_14px_rgba(0,0,0,0.18)]">{T[lang].promo.off}</span>
);

/** Glass card on a pack photo: meta, name + price, Buy on the right. The saving badge sits on the photo corner (see Badge). */
export function PackCard({ pack, lang }: { pack: Pack; lang: Lang }) {
  const t = T[lang];
  const dark = pack.tone === "dark";
  const soft = dark ? "text-cream/70" : "text-cocoa-700";
  return (
    <div className={`${dark ? "glass-dark text-cream" : "glass text-cocoa"} relative z-10 flex w-full max-w-[300px] items-center justify-between gap-3 rounded-[18px] px-4 py-3 md:px-5 md:py-4`}>
      <div className="min-w-0">
        <p className={`font-mono text-[10px] uppercase tracking-[0.08em] ${soft}`}>{t.card.meta(pack.presets.length).split(" · ")[0]}</p>
        <h3 className="mt-1 font-serif text-[28px] leading-none md:text-[32px]">{pack.name}</h3>
        <p className="mt-1.5 flex items-baseline gap-1.5 whitespace-nowrap">
          <span className="text-base font-semibold tracking-tight">{PRICE[lang]}</span>
          <s className={`text-xs ${soft}`}>
            <span className="sr-only">{t.promo.was} </span>
            {PRICE_WAS[lang]}
          </s>
        </p>
      </div>
      <BuyButton pack={pack} lang={lang} />
    </div>
  );
}
