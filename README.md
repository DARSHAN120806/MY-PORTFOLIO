# Darshan Palkar — Portfolio

React + Vite portfolio with solid colors, self-hosted Space Grotesk and Manrope fonts, and the React Bits HalftoneReveal, StrokeText, and LatticeLoader components.

## Run locally

```sh
npm install
npm run dev
```

Build with `npm run build`; the static output is `dist/`.

## Content

`src/data.js` holds the profile, project collection, and skills. Content comes from the supplied résumé and public GitHub repositories. Links are included only when verified. Project artwork is an illustrative graphic, not an application screenshot. No CGPA is shown because the résumé contains a placeholder.

To add a photo, place it in `public/` and set `profile.portrait` to its absolute site path (for example `/darshan.webp`). The existing HalftoneReveal effect uses the requested settings. Until then, a clearly identified monogram stands in for the portrait.

`public/Darshan_Palkar_Resume.pdf` is the actual résumé download. Replace it to update the résumé.

## Animation sources

- HalftoneReveal: supplied component source.
- StrokeText: official React Bits JavaScript + CSS registry.
- LatticeLoader: official React Bits JavaScript + CSS registry.
- https://reactbits.dev

Contact links use email, GitHub, and LinkedIn. Email copying falls back to the mail application if clipboard access fails. Project details use a native modal dialog for keyboard focus and Escape support.

## Hero visual options

The hero uses the supplied React Bits ProfileCard with a dark frame, copper highlights, tilt, a profile footer, and a contact action. Set profile.heroVisual in src/data.js to 'halftone' to restore the original portrait effect, or 'profile' to keep the ProfileCard. To provide a personal photo, attach it in the chat, or place it in public/ and set profile.portrait to its site path. The same photo appears in the card and its small footer avatar. Until then, the monogram is explicitly identified as a placeholder.

Both heading words animate on load and replay on hover, touch, and keyboard activation. A dedicated Skills section lists all 55 résumé skills across eight categories. The supplied React Bits FlowingMenu animates category headers on hover or focus while complete skill lists remain visible. Other section headings animate on entry and replay on hover. Reduced-motion settings are respected.
