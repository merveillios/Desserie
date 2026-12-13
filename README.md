# Desserie

Website for Desserie Lightroom presets. Built with Next.js, Tailwind and Motion, and deployed on Vercel.

- `/id`: Indonesian, Rp24.900, checkout through Lynk
- `/en`: English, $4.99, checkout through Polar
- `/[lang]/euphoria`, `/midnight`, `/fujifilm`: pack pages

Every page is static, with no server code, forms or third-party scripts.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm test         # checks the checkout-link guard
npm run build
```

## Before you go live

1. **Checkout links.** Open `lib/checkout.ts` and paste each product link into `LINKS`.
   - Use `lynk.id/...` or `lynkid.me/...` links for ID and `polar.sh/...` links for EN.
   - The build fails on any link that isn't `https` on those domains, so a typo can't send buyers to the wrong place.
   - While a link is empty, its Buy button stays greyed out.
2. **Photos.** Put the photos in `public/photos/` as `.jpg` files. The names to use are listed in `lib/content.ts`, for example `e1-base.jpg` and `m2-cherry.jpg`.
   - The photos are **not committed** (see `.gitignore`), because the current test photos are not ours to publish.
   - Use photos you own. When you're ready, delete the `public/photos/*.jpg` line from `.gitignore` and commit them.
   - Until then, every photo slot shows the pack's flat colour.
3. **Socials.** Fill in `SOCIAL` in `lib/content.ts`. Empty entries show as plain text.

## Where things live

| File | What it holds |
| --- | --- |
| `lib/content.ts` | All text (ID/EN), the packs, preset names, prices and gallery photos |
| `lib/checkout.ts` | Checkout links and the guard that validates them |
| `components/` | Nav, footer, pack card, before/after slider, gallery, how-to tabs, tilt, cursor |
| `next.config.ts` | Redirect from `/` to `/id`, plus the security headers (CSP, HSTS, frame-ancestors none, and so on) |

The before/after slider and the tilt effect are adapted from Motion Primitives components on 21st.dev.

## Deploy

Import the repository on Vercel. It needs no settings and no environment variables.
