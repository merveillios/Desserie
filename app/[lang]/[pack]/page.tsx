import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Compare } from "@/components/Compare";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Nav } from "@/components/Nav";
import { BuyButton, PackCard } from "@/components/PackCard";
import { Photo } from "@/components/Photo";
import { Reveal } from "@/components/Reveal";
import { SectionTitle } from "@/components/SectionTitle";
import { Tilt } from "@/components/Tilt";
import { PACKS, PACK_IDS, PRICE, T, isLang, isPack } from "@/lib/content";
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
        <section className="px-5 pb-16 pt-28 md:px-12 md:pb-28 md:pt-36">
          <div className="mb-12 flex flex-col items-center text-center">
            <p className="eyebrow">{p.eyebrow}</p>
            <h1 className="mt-4 font-serif text-[clamp(72px,11vw,136px)] leading-[0.9] tracking-[-0.03em]">{pack.name}</h1>
            <p className="mt-4 text-lg text-cocoa-700 md:text-xl">{pack.tagline[lang]}</p>
          </div>
          <div className="relative mx-auto flex min-h-[480px] max-w-[1120px] items-end justify-end overflow-clip rounded-[24px] p-2.5 md:h-[580px] md:rounded-[32px] md:p-6">
            <Photo name={pack.cover} color={pack.color} alt={pack.name} eager className="absolute inset-0" />
            <div className="glass relative w-full rounded-[20px] p-4 text-cocoa md:max-w-[480px] md:rounded-[28px] md:p-7">
              <dl className="divide-y divide-white/70">
                {p.specs(pack.presets.length).map(([k, v]) => (
                  <div key={k} className="flex items-baseline justify-between gap-4 py-2 text-sm first:pt-0 md:py-2.5 md:text-[15px]">
                    <dt className="font-medium">{k}</dt>
                    <dd className="text-right text-[13px] text-cocoa-700 md:text-sm">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/70 pt-3 md:mt-4 md:pt-4">
                <p>
                  <span className="block text-lg font-semibold tracking-tight">{PRICE[lang]}</span>
                  <span className="text-[13px] text-muted">{t.card.note}</span>
                </p>
                <div className="flex gap-2">
                  <Link href="#examples" className="inline-flex h-11 items-center rounded-full border border-cocoa/20 bg-white/60 px-4 text-sm font-medium md:h-12 md:px-5 md:text-[15px] transition-colors hover:bg-white">
                    {p.examples}
                  </Link>
                  <BuyButton pack={pack} lang={lang} />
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
          <Gallery shots={galleryShots([id])} view={t.view} />
        </section>

        {/* Other packs */}
        <section className="px-5 py-16 md:px-12 md:py-28">
          <SectionTitle title={p.others} />
          <div className="mx-auto grid max-w-[1120px] gap-4 md:grid-cols-2 md:gap-5">
            {others.map((oid) => (
              <Reveal key={oid}>
                <Tilt className="relative h-[380px] overflow-clip rounded-[24px] md:h-[400px] md:rounded-[32px]">
                  <Photo name={PACKS[oid].cover} color={PACKS[oid].color} alt={PACKS[oid].name} className="absolute inset-0" />
                  <Link href={`/${lang}/${oid}`} data-cursor={t.view} aria-label={t.card.open(PACKS[oid].name)} className="absolute inset-0" />
                  <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 md:inset-x-6 md:bottom-6 [&>*]:pointer-events-auto">
                    <PackCard pack={PACKS[oid]} lang={lang} compact />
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
