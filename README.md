# Pixel-System

Quiet pages, loud pixels. Pixel-art React components for building dashboards and apps, the website and docs that explain them, and an example app at `/example` built only from the parts.

- **Components** are in `components/pixel/`. They have no dependencies beyond React: copy the folder into your project and import `pixel.css` once.
- **The website** is a static Next.js site: the front page is `app/(home)/`, and the docs start at `/docs`. Page content lives in `lib/docs.ts`, and every live demo is its own file in `demos/`.

## Install the components

Copy `components/pixel/` into your project. The command below is **coming soon** and does not work yet.

```bash
npx pixel-system add --all
```

This copies all of them into `components/pixel/`, as TypeScript or JavaScript to match your project. For a few, name them: `npx pixel-system add button dialog`. Later, `npx pixel-system@latest update` brings them up to date and keeps files you have changed.

The command lives in `cli/`. See [its README](cli/README.md) for the options.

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
4. Run `npm run test:cli`, which checks the install command.

## Release

1. Set the version in `lib/docs.ts` and `cli/package.json`, and add it to the changelog.
2. Run `npm publish ./cli`. It gathers the components first. After the first one, set `onNpm` to `true` in `lib/docs.ts`, or the site keeps saying Coming soon.
3. Push, and publish the site.

## Licence

[MIT](LICENSE). Use it in anything, including paid work, and keep the copyright notice. The fonts and other projects' logos have their own licences.
