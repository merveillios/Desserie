import Link from "next/link";
import { notFound } from "next/navigation";
import { Compare } from "@/components/Compare";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { HowTo } from "@/components/HowTo";
import { Nav } from "@/components/Nav";
import { PackCard } from "@/components/PackCard";
import { Photo, photoSrc } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { Tilt } from "@/components/Tilt";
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
        <section className="relative grid h-[min(100svh,920px)] min-h-[620px] place-items-center overflow-hidden text-cream">
          <div className="absolute inset-0 grid grid-cols-2 grid-rows-2 md:grid-cols-4 md:grid-rows-1">
            {HERO_PHOTOS.map((p, i) => (
              <Photo key={p} name={p} color={neutral} eager={i < 2} className="h-full" />
            ))}
          </div>
          <div className="absolute inset-0 bg-cocoa/70" />
          <div className="relative flex flex-col items-center px-5 pt-10 text-center">
            <h1 className="font-serif text-[clamp(96px,18vw,260px)] leading-[0.9] tracking-[-0.03em]">Desserie</h1>
            <p className="mt-2 font-serif text-[clamp(24px,3vw,44px)] italic">{t.hero.sub}</p>
            <Link href={`/${lang}#shop`} className="glass mt-10 inline-flex h-12 items-center gap-2 rounded-full px-7 text-[15px] font-medium text-cocoa transition-transform hover:-translate-y-0.5">
              {t.hero.cta} <span aria-hidden>→</span>
            </Link>
          </div>
        </section>

        {/* Shop: bento with glass cards */}
        <section id="shop" className="px-5 py-24 md:px-12 md:py-36">
          <SectionTitle eyebrow={t.shop.eyebrow} title={t.shop.title} sub={t.shop.sub} />
          <div className="mx-auto grid max-w-[1344px] gap-5 md:grid-cols-2 md:grid-rows-2 md:gap-6">
            {PACK_IDS.map((id, i) => {
              const pack = PACKS[id];
              return (
                <Reveal key={id} delay={i * 0.08} className={i === 0 ? "md:row-span-2" : ""}>
                  <Tilt className={`relative h-[500px] overflow-hidden rounded-[28px] md:rounded-[36px] ${i === 0 ? "md:h-[820px]" : "md:h-[398px]"}`}>
                    <Photo name={pack.cover} color={pack.color} alt={pack.name} className="absolute inset-0" />
                    <Link href={`/${lang}/${id}`} data-cursor={t.view} aria-label={t.card.open(pack.name)} className="absolute inset-0" />
                    <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 md:inset-x-6 md:bottom-6 [&>*]:pointer-events-auto">
                      <PackCard pack={pack} lang={lang} compact />
                    </div>
                  </Tilt>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Before / after */}
        <section className="bg-surface px-5 py-24 md:px-12 md:py-36">
          <SectionTitle eyebrow={t.compare.eyebrow} title={t.compare.title} sub={t.compare.sub} />
          <Reveal className="mx-auto max-w-[1344px]">
            <Compare packs={comparePacks(lang, PACK_IDS)} labels={t.compare} />
          </Reveal>
        </section>

        {/* Gallery */}
        <section id="gallery" className="py-24 md:py-36">
          <div className="px-5 md:px-12">
            <SectionTitle eyebrow={t.gallery.eyebrow} title={t.gallery.title} center={false} />
          </div>
          <Gallery
            shots={galleryShots(PACK_IDS)}
            filters={[["all", t.gallery.all], ...PACK_IDS.map((id): [string, string] => [id, PACKS[id].name])]}
            labels={{ prev: t.gallery.prev, next: t.gallery.next, view: t.view }}
          />
        </section>

        {/* How to */}
        <section id="how" className="bg-surface px-5 py-24 md:px-12 md:py-36">
          <SectionTitle eyebrow={t.how.eyebrow} title={t.how.title} />
          <Reveal className="mx-auto max-w-[1344px]">
            <HowTo tabs={t.how.tabs} steps={t.how.steps} photo={photoSrc("f2-classic")} />
          </Reveal>
        </section>

        {/* FAQ: native details, no JS */}
        <section id="faq" className="px-5 py-24 md:py-36">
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
        <section className="px-5 pb-24 md:px-12 md:pb-36">
          <Reveal className="relative mx-auto grid h-[560px] max-w-[1344px] place-items-center overflow-hidden rounded-[28px] md:rounded-[36px]">
            <div className="absolute inset-0 grid grid-cols-3">
              {CTA_PHOTOS.map((p) => (
                <Photo key={p} name={p} color={neutral} className="h-full" />
              ))}
            </div>
            <div className="glass relative mx-5 flex max-w-[510px] flex-col items-center rounded-[32px] px-8 py-12 text-center md:px-16">
              <h2 className="font-serif text-5xl leading-none md:text-[80px]">
                {t.cta.title.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </h2>
              <p className="mt-5 text-cocoa-700">{t.cta.sub}</p>
              <Link href={`/${lang}#shop`} className="mt-7 inline-flex h-12 items-center gap-2 rounded-full bg-cocoa px-7 text-[15px] font-medium text-cream transition-colors hover:bg-cocoa-700">
                {t.cta.button} <span aria-hidden>→</span>
              </Link>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
