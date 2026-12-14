import Link from "next/link";
import { notFound } from "next/navigation";
import { Compare } from "@/components/Compare";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { HowTo } from "@/components/HowTo";
import { Nav } from "@/components/Nav";
import { Badge, PackCard } from "@/components/PackCard";
import { Photo, photoSrc } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { Tilt } from "@/components/Tilt";
import { Ticker } from "@/components/Ticker";
import { PACKS, PACK_IDS, T, isLang } from "@/lib/content";
import { comparePacks, galleryShots } from "@/lib/props";
import { SectionTitle } from "@/components/SectionTitle";

const HERO_PHOTOS = ["e2-after", "f2-classic", "e3-honey", "e1-base"];
const CTA_PHOTOS = ["e1-warmdark", "m1-base", "f1-base"];

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = T[lang];
  const other = lang === "id" ? "en" : "id";
  const neutral = "#c9b8a4";

  return (
    <>
      <Nav lang={lang} alt={`/${other}`} />
      <main>
        {/* Hero: full-bleed strip, cocoa overlay, wordmark */}
        <section className="relative grid h-[64svh] min-h-[460px] md:h-[min(88svh,760px)] md:min-h-[540px] place-items-center overflow-clip text-cream">
          <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 md:grid-cols-4 md:grid-rows-1">
            {HERO_PHOTOS.map((p, i) => (
              <Photo key={p} name={p} color={neutral} eager={i < 2} className="h-full" />
            ))}
          </div>
          <div className="absolute inset-0 bg-cocoa/70" />
          <div className="relative flex flex-col items-center px-5 pt-10 text-center">
            <h1 className="font-serif text-[clamp(76px,15vw,200px)] leading-[0.9] tracking-[-0.03em]">Desserie</h1>
            <p className="mt-2 font-serif text-[clamp(22px,2.4vw,36px)] italic">{t.hero.sub}</p>
            <a href={`/${lang}#shop`} className="glass mt-7 inline-flex h-12 md:mt-10 items-center gap-2 rounded-full px-7 text-[15px] font-medium text-cocoa transition-transform hover:-translate-y-0.5">
              {t.hero.cta} <span aria-hidden>→</span>
            </a>
          </div>
        </section>

        <Ticker items={t.ticker(t.promo.off, t.card.meta(PACK_IDS.reduce((n, id) => n + PACKS[id].presets.length, 0)).split(" · ")[0])} photos={galleryShots(PACK_IDS)} />

        {/* Shop: bento with glass cards */}
        <section id="shop" className="px-5 py-16 md:px-12 md:py-28">
          <SectionTitle eyebrow={t.shop.eyebrow} title={t.shop.title} sub={t.shop.sub} />
          <Reveal>
          <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 md:mx-auto md:grid md:max-w-[1120px] md:grid-cols-2 md:grid-rows-2 md:gap-5 md:overflow-visible md:px-0">
            {PACK_IDS.map((id, i) => {
              const pack = PACKS[id];
              return (
                <div key={id} className={`w-[84%] shrink-0 snap-center md:w-auto ${i === 0 ? "md:row-span-2" : ""}`}>
                  <Tilt className={`relative h-[380px] overflow-clip rounded-[24px] md:rounded-[32px] ${i === 0 ? "md:h-[540px]" : "md:h-[260px]"}`}>
                    <Photo name={pack.cover} color={pack.color} alt={pack.name} className="absolute inset-0" />
                    <Link href={`/${lang}/${id}`} data-cursor={t.view} aria-label={t.card.open(pack.name)} className="absolute inset-0" />
                    <span className="pointer-events-none absolute left-3 top-3 z-10 md:left-5 md:top-5"><Badge lang={lang} /></span>
                    <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 md:inset-x-6 md:bottom-6">
                      <PackCard pack={pack} lang={lang} />
                    </div>
                  </Tilt>
                </div>
              );
            })}
          </div>
          </Reveal>
        </section>

        {/* Before / after */}
        <section className="bg-surface px-5 py-16 md:px-12 md:py-28">
          <SectionTitle eyebrow={t.compare.eyebrow} title={t.compare.title} sub={t.compare.sub} />
          <Reveal className="mx-auto max-w-[960px]">
            <Compare packs={comparePacks(lang, PACK_IDS)} labels={t.compare} />
          </Reveal>
        </section>

        {/* Gallery */}
        <section id="gallery" className="py-16 md:py-28">
          <div className="px-5 md:px-12">
            <SectionTitle eyebrow={t.gallery.eyebrow} title={t.gallery.title} center={false} />
          </div>
          <Gallery shots={galleryShots(PACK_IDS)} labels={{ ...t.gallery, view: t.view }} />
        </section>

        {/* How to */}
        <section id="how" className="bg-surface px-5 py-16 md:px-12 md:py-28">
          <SectionTitle eyebrow={t.how.eyebrow} title={t.how.title} />
          <Reveal className="mx-auto max-w-[1120px]">
            <HowTo tabs={t.how.tabs} steps={t.how.steps} photo={photoSrc("f2-classic")} />
          </Reveal>
        </section>

        {/* FAQ: native details, no JS */}
        <section id="faq" className="px-5 py-16 md:py-28">
          <SectionTitle title={t.faq.title} />
          <div className="mx-auto max-w-[760px] divide-y divide-line border-y border-line">
            {t.faq.items.map(([q, a], i) => (
              <details key={q} open={i === 0} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {q}
                  <span aria-hidden className="text-2xl font-light text-cherry transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 max-w-[640px] text-cocoa-700">{a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Closing CTA */}
        <section className="px-5 pb-16 md:px-12 md:pb-28">
          <Reveal className="relative mx-auto grid h-[360px] max-w-[1120px] place-items-center overflow-clip rounded-[24px] md:h-[440px] md:rounded-[32px]">
            <div className="absolute inset-0 grid grid-cols-3">
              {CTA_PHOTOS.map((p) => (
                <Photo key={p} name={p} color={neutral} className="h-full" />
              ))}
            </div>
            <div className="glass relative mx-5 flex max-w-[510px] flex-col items-center rounded-[24px] px-6 py-8 text-center md:px-12 md:py-10">
              <h2 className="font-serif text-[36px] leading-none md:text-[56px]">
                {t.cta.title.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </h2>
              <p className="mt-3 text-cocoa-700">{t.cta.sub}</p>
              <a href={`/${lang}#shop`} className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-cocoa px-6 text-sm font-medium text-cream transition-colors hover:bg-cocoa-700">
                {t.cta.button} <span aria-hidden>→</span>
              </a>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
