# Prankush Kulshrestha — Portfolio

A responsive React + TypeScript portfolio built with Vite. The content is aligned to the résumé supplied for the November 2026 application cycle.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Stack

- React + TypeScript
- Vite
- Framer Motion
- Lucide React
- Custom CSS

## Content structure

- `src/data/portfolio.ts` — profile, résumé-aligned skill inventory, projects, achievements and leadership
- `src/App.tsx` — page sections and responsive navigation
- `src/components/SkillExplorer.tsx` — searchable, category-based skill explorer
- `src/components/ProjectModal.tsx` — interactive project case studies
- `src/styles.css` — visual system, responsive layout and theme

## Contact links

The email, LinkedIn and GitHub links are already configured in `src/data/portfolio.ts`:

- Email: kulshresthaprankush@gmail.com
- LinkedIn: https://www.linkedin.com/in/prankush-kulshrestha/
- GitHub: https://github.com/PrankushKulshrestha

## Résumé alignment

The portfolio includes only the four projects listed in the résumé: CRM Helpdesk Platform, PEWC v2, Multimodal Emotion Recognition, and Adaptive Multi-Strategy Fennec Fox Optimization. Skills, education, achievements and leadership are taken from the résumé. The site avoids assigning extra project experience or unlisted technologies beyond those details.

## Notes

- `src/vite-env.d.ts` includes the Vite client type reference needed for asset and CSS imports.
- No external API keys or paid services are required.
- Google Fonts are loaded from Google Fonts; system font fallbacks remain available if the request is blocked.


## Appearance

The header includes a light/dark theme toggle. The selected appearance is saved in browser local storage and restored on the next visit. The light theme uses a warm paper-and-ink palette while preserving the portfolio layout and content.
