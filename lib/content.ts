export const LANGS = ["id", "en"] as const;
export type Lang = (typeof LANGS)[number];
export const isLang = (v: string): v is Lang => (LANGS as readonly string[]).includes(v);

export type PackId = "euphoria" | "midnight" | "fujifilm";
export const PACK_IDS: PackId[] = ["euphoria", "midnight", "fujifilm"];
export const isPack = (v: string): v is PackId => (PACK_IDS as string[]).includes(v);

// One store and one price per language: ID → Lynk (QRIS), EN → Polar (card).
export const STORE = { id: "lynk", en: "polar" } as const;
export const PRICE = { id: "Rp24.900", en: "$4.99" } as const;
/** Normal price shown struck through while the promo runs. Keep "off" in T[lang].promo in step with it; set both to the real numbers. */
export const PRICE_WAS = { id: "Rp56.900", en: "$11.39" } as const;

type L = Record<Lang, string>;
export type Sample = { before: string; after: string; label: L };

export type Pack = {
  id: PackId;
  name: string;
  /** Flat colour shown while a photo is missing. */
  color: string;
  tone: "light" | "dark";
  cover: string;
  tagline: L;
  /** Pack-page description: a short headline and a paragraph. */
  mood: { title: L; body: L };
  presets: string[];
  samples: Sample[];
};

export const PACKS: Record<PackId, Pack> = {
  euphoria: {
    id: "euphoria",
    name: "Euphoria",
    color: "#d9b8b8",
    tone: "light",
    cover: "e1-base",
    tagline: { id: "Pink dreamy. Kulit peach. Kabut lembut.", en: "Dreamy pinks. Peachy skin. Soft haze." },
    mood: {
      title: { id: "Lembut, hangat & dreamy.", en: "Soft, warm & dreamy." },
      body: {
        id: "Pink tipis, kulit peach, dan kabut halus bikin foto kafe, potret, dan sore hari terasa hangat. Sebelas variasi: lebih terang, lebih kuat, hangat, sampai khusus kulit dan langit.",
        en: "Faint pinks, peachy skin and a gentle haze make cafés, portraits and late afternoons feel warm. Eleven variations: lighter, stronger, warmer, plus ones made for skin and sky.",
      },
    },
    presets: ["Euphoria", "Euphoria Light", "Euphoria Strong", "Euphoria Warm", "Euphoria Warm Dark", "Euphoria Skin", "Euphoria Warm Skin", "Euphoria Honey", "Euphoria Teal Sky", "Euphoria Indoor", "Euphoria Faded"],
    samples: [
      { before: "e2-before", after: "e2-after", label: { id: "Jalan · Sore", en: "Street · Dusk" } },
      { before: "e3-before", after: "e3-honey", label: { id: "Gang · Siang", en: "Alley · Midday" } },
    ],
  },
  midnight: {
    id: "midnight",
    name: "Midnight",
    color: "#2b3247",
    tone: "dark",
    cover: "m1-base",
    tagline: { id: "Biru pekat. Merah cherry. Hitam bersih.", en: "Deep blues. Cherry reds. Clean blacks." },
    mood: {
      title: { id: "Pekat, tajam & berani.", en: "Deep, crisp & bold." },
      body: {
        id: "Biru dalam, merah cherry, dan hitam yang bersih bikin jalanan malam dan lampu kota tampil dramatis. Sepuluh variasi: lebih terang, lebih kuat, merah, rose, sampai hitam-putih.",
        en: "Deep blues, cherry reds and clean blacks make night streets and city lights look dramatic. Ten variations: lighter, stronger, red, rose and a black-and-white one.",
      },
    },
    presets: ["Midnight", "Midnight Light", "Midnight Medium", "Midnight Strong", "Midnight Red", "Midnight Light Red", "Midnight Warm Skin", "Midnight Rose", "Midnight Cherry", "Midnight Mono"],
    samples: [
      { before: "m2-before", after: "m2-cherry", label: { id: "Kafe · Sore", en: "Café · Afternoon" } },
      { before: "m3-before", after: "m3-rose", label: { id: "Pesawat · Pagi", en: "Plane · Morning" } },
    ],
  },
  fujifilm: {
    id: "fujifilm",
    name: "Fujifilm",
    color: "#b3c4a6",
    tone: "light",
    cover: "f1-base",
    tagline: { id: "Hijau lembut. Kontras halus. Kulit tenang.", en: "Soft greens. Gentle contrast. Calm skin." },
    mood: {
      title: { id: "Kalem, natural & berasa film.", en: "Calm, natural & filmic." },
      body: {
        id: "Hijau lembut, kontras halus, dan kulit yang tenang memberi nuansa kamera film untuk jalan-jalan dan keseharian. Sepuluh variasi: hangat, dingin, hijau, indoor, pudar, sampai hitam-putih.",
        en: "Soft greens, gentle contrast and calm skin give everyday walks a film-camera feel. Ten variations: warm, cool, green, indoor, faded and black-and-white.",
      },
    },
    presets: ["Fujifilm Classic", "Fujifilm Light", "Fujifilm Strong", "Fujifilm Warm", "Fujifilm Cool", "Fujifilm Skin", "Fujifilm Green", "Fujifilm Indoor", "Fujifilm Faded", "Fujifilm Acros Mono"],
    samples: [
      { before: "f2-before", after: "f2-classic", label: { id: "Kamar · Pagi", en: "Room · Morning" } },
      { before: "f3-before", after: "f3-acros", label: { id: "Kopi · Meja", en: "Coffee · Table" } },
    ],
  },
};

export const SHOTS: { src: string; pack: PackId; label: string }[] = [
  { src: "e3-honey", pack: "euphoria", label: "Euphoria · Honey" },
  { src: "m2-cherry", pack: "midnight", label: "Midnight · Cherry" },
  { src: "f2-classic", pack: "fujifilm", label: "Fujifilm · Classic" },
  { src: "e1-warmskin", pack: "euphoria", label: "Euphoria · Warm Skin" },
  { src: "m3-rose", pack: "midnight", label: "Midnight · Rose" },
  { src: "f3-acros", pack: "fujifilm", label: "Fujifilm · Acros Mono" },
  { src: "e2-light", pack: "euphoria", label: "Euphoria · Light" },
  { src: "m1-base", pack: "midnight", label: "Midnight" },
  { src: "f1-base", pack: "fujifilm", label: "Fujifilm · Classic" },
  { src: "e3-tealsky", pack: "euphoria", label: "Euphoria · Teal Sky" },
  { src: "e1-warmdark", pack: "euphoria", label: "Euphoria · Warm Dark" },
  { src: "e2-faded", pack: "euphoria", label: "Euphoria · Faded" },
];

/** Leave a value empty and the link is shown as plain text. */
export const SOCIAL = { instagram: "", threads: "", email: "" };

export const T = {
  id: {
    meta: { title: "Desserie — Preset Lightroom", description: "Tiga pack preset Lightroom untuk foto sehari-hari: Euphoria, Midnight, Fujifilm. Rp24.900 per pack, sekali bayar." },
    nav: { shop: "Toko", gallery: "Galeri", how: "Cara pakai", contact: "Kontak", cta: "Lihat preset", menu: "Menu", lang: "Ganti bahasa" },
    hero: { sub: "Preset Lightroom", cta: "Beli preset" },
    promo: { off: "Hemat 56%", was: "Harga normal" },
    ticker: (off: string, count: string): [string, string][] => [[off, "harga rilis"], [count, "siap pakai"], [".XMP + .DNG", "dua format"], ["HP", "& laptop"], ["1 tap", "langsung jadi"], ["Sekali bayar", "punya selamanya"]],
    shop: { eyebrow: "Preset", title: "Pilih rasamu.", sub: "Sekali bayar, punya selamanya. Harga promo selama masa rilis." },
    card: { meta: (n: number) => `${n} preset · HP & Laptop`, buy: "Beli", note: "sekali bayar · via Lynk", soon: "Link checkout segera dipasang", open: (name: string) => `Buka halaman ${name}` },
    view: "Lihat",
    compare: { eyebrow: "Sebelum & sesudah", title: "Geser. Lihat bedanya.", sub: "Sisi kiri foto asli. Sisi kanan setelah satu tap.", before: "Sebelum", after: "Sesudah", slider: "Geser untuk membandingkan", hint: "pilih contoh lain buat ganti fotonya", sample: "Contoh" },
    gallery: { eyebrow: "Galeri", title: "Dibuat dengan Desserie.", close: "Tutup", prev: "Foto sebelumnya", next: "Foto berikutnya" },
    how: {
      eyebrow: "Cara pakai",
      title: "Siap dalam dua menit.",
      tabs: ["Lightroom HP", "Lightroom Laptop"],
      steps: [
        ["Download", ["Buka link di email setelah bayar, simpan file-nya.", "Buka link di email setelah bayar, simpan file-nya."]],
        ["Import", ["Buka file DNG di Lightroom HP, lalu tap Create Preset.", "Di Lightroom Classic atau Camera Raw, import file .XMP lewat panel Presets."]],
        ["Simpan", ["Masukkan ke grup Desserie biar gampang dicari.", "Masukkan ke grup Desserie biar gampang dicari."]],
        ["Pakai", ["Buka foto, tap Presets, pilih look-nya, atur Amount.", "Buka foto, klik preset-nya, atur Amount."]],
      ] as [string, [string, string]][],
    },
    faq: {
      title: "Pertanyaan.",
      items: [
        ["Bisa dipakai di Lightroom gratis?", "Bisa. Pakai file DNG di Lightroom HP gratis, atau file .XMP di Lightroom Classic dan Camera Raw."],
        ["Bayarnya gimana?", "Lewat Lynk, bisa pakai QRIS. Setelah bayar, link download langsung dikirim ke email kamu."],
        ["Hasilnya bakal sama persis?", "Tergantung cahaya dan kamera. Mulai dari preset utama, lalu atur slider Amount dan Exposure sampai pas."],
      ] as [string, string][],
    },
    cta: { title: ["Pilih rasamu.", "Tap sekali."], sub: "Tiga pack, masing-masing Rp24.900.", button: "Lihat semua preset" },
    footer: {
      note: "Preset bisa dipakai di Lightroom HP (gratis), Lightroom Classic, dan Camera Raw. Sekali bayar, tanpa langganan. Hasil bisa beda tergantung cahaya dan kamera.",
      tagline: "Warna film, sekali tap.",
      presets: "Preset",
      help: "Bantuan",
      helpLinks: ["Cara install", "FAQ", "Kontak"],
      follow: "Ikuti",
      copy: "© 2026 Desserie. Semua hak dilindungi.",
      locale: "Indonesia · Bahasa Indonesia",
    },
    product: {
      specs: (n: number) => [[String(n), "preset"], [".XMP + .DNG", "dua format"], ["HP + Laptop", "Lightroom & Camera Raw"], ["Amount", "slider buat atur kekuatan"]],
      examples: "Lihat contoh",
      more: "Selengkapnya",
      less: "Lebih sedikit",
      baTitle: "Satu tap. Selesai.",
      baSub: "Geser garisnya. Pilih contoh di bawah buat ganti foto.",
      inside: "Isi pack",
      insideTitle: (n: number) => [`${n} preset,`, "satu rasa."],
      insideSub: (name: string) => `Mulai dari ${name}, lalu pilih variasi yang cocok sama cahayanya. Atur halus pakai slider Amount.`,
      galleryTitle: (name: string) => ["Difoto pakai HP.", `Diselesaikan dengan ${name}.`],
      others: "Coba rasa lain.",
    },
  },
  en: {
    meta: { title: "Desserie — Lightroom presets", description: "Three Lightroom preset packs for everyday photos: Euphoria, Midnight, Fujifilm. $4.99 per pack, pay once." },
    nav: { shop: "Shop", gallery: "Gallery", how: "How to use", contact: "Contact", cta: "Shop presets", menu: "Menu", lang: "Change language" },
    hero: { sub: "Lightroom presets", cta: "Buy presets" },
    promo: { off: "Save 56%", was: "Regular price" },
    ticker: (off: string, count: string): [string, string][] => [[off, "launch price"], [count, "ready to use"], [".XMP + .DNG", "both formats"], ["Mobile", "& desktop"], ["1 tap", "done"], ["Pay once", "keep it forever"]],
    shop: { eyebrow: "Presets", title: "Pick your mood.", sub: "Pay once, keep it forever. Launch price for a limited time." },
    card: { meta: (n: number) => `${n} presets · Mobile & Desktop`, buy: "Buy", note: "one-time · via Polar", soon: "Checkout link coming soon", open: (name: string) => `Open the ${name} page` },
    view: "View",
    compare: { eyebrow: "Before & after", title: "Drag. See the difference.", sub: "The left side is the original photo. The right side is one tap later.", before: "Before", after: "After", slider: "Drag to compare", hint: "pick another sample to switch the photo", sample: "Sample" },
    gallery: { eyebrow: "Gallery", title: "Made with Desserie.", close: "Close", prev: "Previous photo", next: "Next photo" },
    how: {
      eyebrow: "How to use",
      title: "Ready in two minutes.",
      tabs: ["Lightroom Mobile", "Lightroom Desktop"],
      steps: [
        ["Download", ["Open the link in your email after paying and save the files.", "Open the link in your email after paying and save the files."]],
        ["Import", ["Open the DNG in Lightroom Mobile and tap Create Preset.", "In Lightroom Classic or Camera Raw, import the .XMP files from the Presets panel."]],
        ["Save", ["Put them in a Desserie group so they're easy to find.", "Put them in a Desserie group so they're easy to find."]],
        ["Use", ["Open a photo, tap Presets, pick a look and adjust Amount.", "Open a photo, click a preset and adjust Amount."]],
      ] as [string, [string, string]][],
    },
    faq: {
      title: "Questions.",
      items: [
        ["Does it work with free Lightroom?", "Yes. Use the DNG files in free Lightroom Mobile, or the .XMP files in Lightroom Classic and Camera Raw."],
        ["How do I pay?", "Through Polar with a card. The download link arrives in your email right after paying."],
        ["Will my photo look exactly the same?", "It depends on the light and camera. Start with the main preset, then adjust Amount and Exposure until it fits."],
      ] as [string, string][],
    },
    cta: { title: ["Pick a mood.", "Tap once."], sub: "Three packs, $4.99 each.", button: "See all presets" },
    footer: {
      note: "Presets work in Lightroom Mobile (free), Lightroom Classic and Camera Raw. One-time price, no subscription. Results vary with light and camera.",
      tagline: "Film colour, one tap.",
      presets: "Presets",
      help: "Help",
      helpLinks: ["How to install", "FAQ", "Contact"],
      follow: "Follow",
      copy: "© 2026 Desserie. All rights reserved.",
      locale: "Indonesia · English",
    },
    product: {
      specs: (n: number) => [[String(n), "presets"], [".XMP + .DNG", "both formats"], ["Mobile + Desktop", "Lightroom & Camera Raw"], ["Amount", "slider for strength"]],
      examples: "See examples",
      more: "Read more",
      less: "Show less",
      baTitle: "One tap. That's it.",
      baSub: "Drag the line. Pick a sample below to switch the photo.",
      inside: "What's inside",
      insideTitle: (n: number) => [`${n} presets,`, "one mood."],
      insideSub: (name: string) => `Start with ${name}, then pick a variation that suits your light. Fine-tune with the Amount slider.`,
      galleryTitle: (name: string) => ["Shot on phones.", `Finished with ${name}.`],
      others: "Try another mood.",
    },
  },
} satisfies Record<Lang, unknown>;

export type Copy = (typeof T)[Lang];
