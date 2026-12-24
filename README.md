# Arash DamanAfshan — Portfolio

Personal portfolio website for Arash DamanAfshan, a product manager and builder with a product design background — AI-native product building, discovery, UX, and design systems.

**Live site:** [arashdma.github.io/Arashdma-Portfolio](https://arashdma.github.io/Arashdma-Portfolio/)

## Built with

- [Astro](https://astro.build/)
- TypeScript
- Plain CSS
- GitHub Pages

## Run locally

```bash
npm install
npm run dev
```

Astro will print the local development URL in the terminal. To create and preview a production build:

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
├── content.ts        All copy, in English and Persian
├── components/Home.astro   The one page both languages share
├── layouts/          Document head, header, theme switch
├── assets/           Project images (resized to WebP at build)
├── fonts/            Inter and Vazirmatn
├── pages/            / (English), /fa/ (Persian), 404
└── styles/           global.css
public/resume/        Downloadable resume
```

## Update the portfolio

Text, links, case studies and experience are all in `src/content.ts`; change both `en` and `fa`. Case studies link to Medium. The old `/work/*` addresses redirect there from `astro.config.mjs`.

## GitHub Pages deployment

GitHub Pages serves the built files at the root of `main`. Build with the repository base path:

```bash
BASE_PATH=/Arashdma-Portfolio ASTRO_TELEMETRY_DISABLED=1 npm run build
touch dist/.nojekyll
```

Then upload the **contents** of `dist/` to the root of the `main` branch. Do not upload the `dist` folder itself as a nested directory.

## Links

- [LinkedIn](https://www.linkedin.com/in/arashdma/)
- [Medium](https://medium.com/@Arashdma)
- [Dribbble](https://dribbble.com/Arashdma)

## Copyright

© 2026 Arash DamanAfshan. Portfolio content, case studies, and project imagery are not licensed for reuse without permission.
