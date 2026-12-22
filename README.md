# Pixel-System

Quiet pages, loud pixels. Pixel-art React components for building dashboards and apps, the docs site that explains them, and an example app at `/example` built only from the parts.

- **Components** are in `components/pixel/`. They have no dependencies beyond React: copy the folder into your project and import `pixel.css` once.
- **Docs** are a static Next.js site. Page content lives in `lib/docs.ts`, and every live demo is its own file in `demos/`.

## Run it

```bash
npm install
npm run dev     # http://localhost:4610
npm run build   # static site in out/
```

## Add a component

1. Write it in `components/pixel/` and export it from `index.ts`.
2. Add a demo in `demos/` and register it in `demos/index.ts`.
3. Describe it in `lib/docs.ts`. The page, navigation, Markdown and `llms.txt` follow from that.
