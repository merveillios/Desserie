import Link from "next/link";
import { LANGS, T, type Lang } from "@/lib/content";
import { MobileMenu } from "./MobileMenu";

/** Floating cocoa pill nav. `alt` is the same page in the other language. */
export function Nav({ lang, alt }: { lang: Lang; alt: string }) {
  const t = T[lang].nav;
  const links = [
    [t.shop, "shop"],
    [t.gallery, "gallery"],
    [t.how, "how"],
    [t.contact, "contact"],
  ];
  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3 md:top-5">
      <div className="mx-auto flex h-14 border border-white/10 bg-cocoa/90 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.5)] backdrop-blur-xl max-w-[920px] items-center justify-between gap-4 rounded-full pl-6 pr-2 text-cream">
        <Link href={`/${lang}`} className="py-2 font-serif text-2xl leading-none">
          Desserie
        </Link>
        <nav className="hidden gap-8 text-sm text-cream/85 md:flex">
          {links.map(([label, id]) => (
            <a key={id} href={`/${lang}#${id}`} className="transition-colors hover:text-cream">
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div aria-label={t.lang} className="flex rounded-full border border-white/15 p-0.5 font-mono text-[11px]">
            {LANGS.map((l) =>
              l === lang ? (
                <span key={l} aria-current="true" className="rounded-full bg-cream px-3 py-2 uppercase text-cocoa">
                  {l}
                </span>
              ) : (
                <Link key={l} href={alt} hrefLang={l} className="rounded-full px-3 py-2 uppercase text-cream/70 hover:text-cream">
                  {l}
                </Link>
              ),
            )}
          </div>
          <a href={`/${lang}#shop`} className="hidden h-10 items-center rounded-full bg-cream px-4 text-[13px] font-medium text-cocoa transition-colors hover:bg-white md:flex">
            {t.cta}
          </a>
          <MobileMenu label={t.menu}>
            {links.map(([label, id]) => (
              <a key={id} href={`/${lang}#${id}`} className="rounded-xl px-4 py-3 text-sm hover:bg-white/10">
                {label}
              </a>
            ))}
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
