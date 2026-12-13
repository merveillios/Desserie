import { photoSrc } from "@/components/Photo";
import { PACKS, SHOTS, type Lang, type PackId } from "./content.ts";

// Server-side: turn photo names into URLs (or null when missing) for the client components.
export const comparePacks = (lang: Lang, ids: PackId[]) =>
  ids.map((id) => ({
    name: PACKS[id].name,
    color: PACKS[id].color,
    samples: PACKS[id].samples.map((s) => ({ before: photoSrc(s.before), after: photoSrc(s.after), label: s.label[lang] })),
  }));

export const galleryShots = (ids: PackId[]) =>
  SHOTS.filter((s) => ids.includes(s.pack)).map((s) => ({ ...s, src: photoSrc(s.src), color: PACKS[s.pack].color }));
