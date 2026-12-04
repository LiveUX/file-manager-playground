# LiveUX FileManager — Live Interactive Playground

<p>
  <a href="https://liveux.github.io/file-manager-playground/"><img src="https://img.shields.io/badge/Live_Demo-Open_Playground-0EA5E9?style=for-the-badge" alt="Open Live Playground"></a>
  <a href="https://github.com/LiveUX/file-manager-playground/actions/workflows/pages.yml"><img src="https://github.com/LiveUX/file-manager-playground/actions/workflows/pages.yml/badge.svg" alt="Pages Deploy"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-10B981?style=flat-square" alt="MIT License"></a>
</p>

Zero-backend, 100% client-side interactive showcase for **LiveUX FileManager**, powered by [`@liveux/file-manager`](https://github.com/LiveUX/file-manager-js) and `IndexedDbTransport` — deployed live on **GitHub Pages**: [https://liveux.github.io/file-manager-playground/](https://liveux.github.io/file-manager-playground/).

**Documentation (12 Languages):**
[English](docs/en/README.md) · [Türkçe](docs/tr/README.md) · [Français](docs/fr/README.md) · [Deutsch](docs/de/README.md) · [Español](docs/es/README.md) · [العربية](docs/ar/README.md) · [Italiano](docs/it/README.md) · [Português](docs/pt/README.md) · [Nederlands](docs/nl/README.md) · [Polski](docs/pl/README.md) · [日本語](docs/ja/README.md) · [简体中文](docs/zh_CN/README.md)

## What You Can Test Live (Zero Backend)

- **9 Built-in Themes + Light/Dark/Auto Mode** (`tailwind`, `shadcn`, `bootstrap5`, `flowbite`, `daisyui`, `tabler`, `preline`, `material`, `unstyled`).
- **12 Languages + Full Arabic RTL** live switcher.
- **6 MIT SVG Icon Sets** (`classic`, `windows11`, `macos`, `linux`, `minimal`, `vscode`).
- **Real File Operations Persisted in IndexedDB:** drag & drop file uploads, folder creation, rename, move/copy, inline HTML5 `<canvas>` image editor (crop/rotate/flip/resize), code/text preview, Recycle Bin restore/purge, ZIP archive download, storage quota analytics.
- **Modal, OffCanvas & All 5 Picker Variants** (`compact`, `card`, `dropzone`, `avatar`, `input`, plus multi-file reorderable gallery).

## Local Preview

Serve with any static HTTP server (no build step required):

```bash
npx serve .
# or:
php -S 127.0.0.1:8088
```

Then open `http://127.0.0.1:8088/index.html`.

## Deploy to GitHub Pages

Push this repository to GitHub and enable **Settings → Pages → Source: GitHub Actions**. The included [`.github/workflows/pages.yml`](.github/workflows/pages.yml) deploys automatically on every push to `main`.

## License

MIT — see [LICENSE](LICENSE).
