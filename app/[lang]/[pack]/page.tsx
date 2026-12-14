import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Compare } from "@/components/Compare";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Nav } from "@/components/Nav";
import { Badge, BuyButton, PackCard, Price } from "@/components/PackCard";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { Tilt } from "@/components/Tilt";
import { PACKS, PACK_IDS, T, isLang, isPack } from "@/lib/content";
import { comparePacks, galleryShots } from "@/lib/props";

type Props = { params: Promise<{ lang: string; pack: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PACK_IDS.map((pack) => ({ pack }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, pack } = await params;
  if (!isLang(lang) || !isPack(pack)) return {};
  return {
    title: `${PACKS[pack].name} — Desserie`,
    description: PACKS[pack].tagline[lang],
    alternates: { languages: { id: `/id/${pack}`, en: `/en/${pack}` } },
  };
}

export default async function PackPage({ params }: Props) {
  const { lang, pack: id } = await params;
  if (!isLang(lang) || !isPack(id)) notFound();
  const t = T[lang];
  const p = T[lang].product;
  const pack = PACKS[id];
  const others = PACK_IDS.filter((x) => x !== id);

  return (
    <>
      <Nav lang={lang} alt={`/${lang === "id" ? "en" : "id"}/${id}`} />
      <main>
        {/* Hero */}
        <section className="px-5 pb-14 pt-24 md:px-12 md:pb-24 md:pt-32">
          <div className="mb-8 flex flex-col items-center text-center md:mb-12">
            <p className="eyebrow">{p.eyebrow}</p>
            <h1 className="mt-3 font-serif text-[clamp(60px,10vw,120px)] leading-[0.9] tracking-[-0.03em]">{pack.name}</h1>
            <p className="mt-3 text-base text-cocoa-700 md:text-lg">{pack.tagline[lang]}</p>
          </div>
          {/* One product card: photo and details together (side by side on laptop, stacked on phones). */}
          <div className="glass mx-auto grid max-w-[1040px] gap-4 rounded-[28px] p-2.5 md:grid-cols-2 md:gap-6 md:rounded-[36px] md:p-3.5">
            <div className="relative aspect-[4/5] overflow-clip rounded-[20px] md:aspect-auto md:min-h-[440px] md:rounded-[26px]">
              <Photo name={pack.cover} color={pack.color} alt={pack.name} eager className="absolute inset-0" />
              <span className="glass absolute left-3 top-3 rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-cocoa md:left-5 md:top-5">
                {t.card.meta(pack.presets.length)}
              </span>
            </div>
            <div className="flex flex-col px-2.5 pb-2.5 text-cocoa md:py-4 md:pl-0 md:pr-4">
              <h2 className="font-serif text-[28px] leading-[1.05] tracking-[-0.01em] md:text-[32px]">{pack.mood.title[lang]}</h2>
              {/* Marketplace-style description: two lines, tap to show all (CSS only). */}
              <details className="group mt-2">
                <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                  <p className="line-clamp-2 text-[15px] leading-relaxed text-cocoa-700 group-open:line-clamp-none">{pack.mood.body[lang]}</p>
                  <span className="mt-1 inline-block text-sm font-semibold text-cherry">
                    <span className="group-open:hidden">{p.more}</span>
                    <span className="hidden group-open:inline">{p.less}</span>
                  </span>
                </summary>
              </details>
              <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-cocoa/10 pt-5">
                {p.specs(pack.presets.length).map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-[15px] font-semibold leading-snug">{k}</dt>
                    <dd className="text-[13px] leading-snug text-cocoa-700">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 border-t border-cocoa/10 pt-5 md:mt-auto">
                <Price lang={lang} big />
                <p className="mt-1 text-[13px] text-cocoa-700">{t.card.note}</p>
                <div className="mt-4 flex gap-2">
                  <a href="#examples" className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-line bg-surface px-4 text-sm font-medium transition-colors hover:bg-line">
                    {p.examples}
                  </a>
                  <BuyButton pack={pack} lang={lang} className="flex-1" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Before / after */}
        <section id="examples" className="bg-surface px-5 py-16 md:px-12 md:py-28">
          <SectionTitle eyebrow={t.compare.eyebrow} title={p.baTitle} sub={p.baSub} />
          <Reveal className="mx-auto max-w-[960px]">
            <Compare packs={comparePacks(lang, [id])} labels={t.compare} />
          </Reveal>
        </section>

        {/* What's inside */}
        <section className="mx-auto grid max-w-[1120px] gap-10 px-5 py-24 md:grid-cols-[440px_1fr] md:px-12 md:py-36">
          <Reveal>
            <p className="eyebrow">{p.inside}</p>
            <h2 className="mt-4 font-serif text-[44px] leading-[1.02] md:text-[72px]">
              {p.insideTitle(pack.presets.length).map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </h2>
            <p className="mt-5 max-w-sm text-cocoa-700">{p.insideSub(pack.name)}</p>
          </Reveal>
          <ol className="divide-y divide-line border-y border-line">
            {pack.presets.map((name, i) => (
              <li key={name} className="flex items-baseline gap-5 py-4">
                <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-serif text-2xl">{name}</span>
                <span className="ml-auto font-mono text-xs text-muted">.XMP · .DNG</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Gallery */}
        <section className="bg-surface py-16 md:py-28">
          <div className="px-5 md:px-12">
            <SectionTitle eyebrow={t.gallery.eyebrow} title={p.galleryTitle(pack.name)} center={false} />
          </div>
          <Gallery shots={galleryShots([id])} labels={{ ...t.gallery, view: t.view }} />
        </section>

        {/* Other packs */}
        <section className="px-5 py-16 md:px-12 md:py-28">
          <SectionTitle title={p.others} />
          <div className="mx-auto grid max-w-[1120px] gap-4 md:grid-cols-2 md:gap-5">
            {others.map((oid) => (
              <Reveal key={oid}>
                <Tilt className="relative h-[340px] overflow-clip rounded-[24px] md:h-[360px] md:rounded-[32px]">
                  <Photo name={PACKS[oid].cover} color={PACKS[oid].color} alt={PACKS[oid].name} className="absolute inset-0" />
                  <Link href={`/${lang}/${oid}`} data-cursor={t.view} aria-label={t.card.open(PACKS[oid].name)} className="absolute inset-0" />
                  <span className="pointer-events-none absolute left-3 top-3 z-10 md:left-5 md:top-5"><Badge lang={lang} /></span>
                  <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 md:inset-x-6 md:bottom-6 [&>*]:pointer-events-auto">
                    <PackCard pack={PACKS[oid]} lang={lang} />
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
      <Footer lang={lang} />
    </>
  );
}
