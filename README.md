# Pixel-System

Quiet pages, loud pixels. Pixel-art React components for building dashboards and apps, the website and docs that explain them, and an example app at `/example` built only from the parts.

- **Components** are in `components/pixel/`. They have no dependencies beyond React: copy the folder into your project and import `pixel.css` once.
- **The website** is a static Next.js site: the front page is `app/(home)/`, and the docs start at `/docs`. Page content lives in `lib/docs.ts`, and every live demo is its own file in `demos/`.

## Install the components

```bash
npx shadcn@latest add https://raw.githubusercontent.com/jamin-groot/Pixel-System/main/public/r/pixel-system.json
```

This adds all of them to `components/pixel/`. For one component, swap `pixel-system` for its name, such as `button`.

Not using TypeScript? Put `js/` before the name: `.../public/r/js/pixel-system.json` adds the same components as plain `.jsx` files.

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
4. Run `npm run registry` and commit `public/r/`, which the install command reads.
