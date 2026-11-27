# Camellito landing page

React 18 + Vite + Tailwind v4. Manrope from Google Fonts.

## Run

```
npm install
npm run dev
```

## Where things are

- `src/index.css` holds the design tokens (brand red #CE1920, gold #DF931C, ink, line, muted) as Tailwind theme variables.
- `src/components/` holds one file per section: Nav, Hero, PhoneMockups, HowItWorks, Services, WhyCamellito, ForProviders, Reviews, Faq, Footer.
- `src/components/StoreButtons.jsx` holds the iOS and Android download buttons. Point the two `href` values at the real store listings when they exist, and swap the generic glyphs for the official Apple and Google badges before launch.
- `src/components/PhoneMockups.jsx` draws the two hero phone screens in JSX. Replace them with PNG exports of the real Figma screens whenever you want.
- `src/components/Icons.jsx` holds the single outline icon set and the placeholder logo. Swap the logo for the real red and gold wordmark.
