# solomoneshun.vercel.app

One page about Solomon Eshun, founder of Deepfield, and a page of photos. Built with Next.js and deployed on Vercel: a push to `master` goes live.

- **Words and links:** `src/content/site.ts`
- **Galería (photos):** put a compressed image in `public/gallery/` and add it to its year in `src/content/gallery.ts`
- **Look:** `src/app/globals.css`. One dark theme, Instrument Serif and Geist, and one point of terracotta, the same family as deepfield.africa.
- **The sky behind the words:** `src/components/DeepField.tsx`
- **CV:** `public/SolomonEshun_Resume_AI_ML_Engineer.pdf`
- **Link preview:** `public/share.jpg`, 1200 × 630. Take it again when the opening changes.

Old addresses (`/work`, `/research` and so on) are redirected in `next.config.ts`.

Keep it short. If something new goes in, something old comes out.

```bash
npm install
npm run dev
```
