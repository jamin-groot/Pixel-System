# pixel-system

Adds [Pixel-System](https://pixel-system-rosy.vercel.app) components to your React project. The files are copied in, so the code is yours to change. No dependencies are added.

```bash
npx pixel-system add button
```

| Command | What it does |
|---|---|
| `add button dialog` | Adds these, with the files they need |
| `add --all` | Adds everything |
| `update` | Brings what you added up to date |
| `list` | Shows every component |

| Option | What it does |
|---|---|
| `--dir <folder>` | Where the files go. Normally worked out from your `@/` alias |
| `--js`, `--ts` | JavaScript or TypeScript. Normally worked out from your project |
| `--overwrite` | Also replaces files you have changed |
| `--dry-run` | Shows what would happen and writes nothing |

Files you have changed are kept unless you say `--overwrite`. To know which those are, the command keeps a small `.pixel-system.json` beside the components. Commit it with them.

MIT licensed.
