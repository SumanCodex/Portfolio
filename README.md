# Suman Bhattacharya: portfolio
Static single-page site built with Vite, React, TypeScript and custom CSS.

## Folders
`src/data` content, `src/sections` page sections, `src/components` shared parts, `src/styles` CSS, `public` favicon.

## Run (Node 20+)
`npm install`, `npm run dev`, `npm run build` (output in `dist`), `npm run preview`

## Edit content
Everything listed is in `src/data/portfolio.ts`; headline and hero terminal are in `src/sections/Hero.tsx`.
- Personal details: `me`, `about`
- Achievement, certificate: add an object to `achievements` or `certificates`
- Project: add `{ name, text, stack, url }` to `projects`; the empty state disappears

## GitHub
Create an empty repository on GitHub, then:
```
git init
git add .
git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/SumanCodex/portfolio.git
git push -u origin main
```
## Vercel
Add New > Project, import the repository, keep the Vite preset (build `npm run build`, output `dist`), Deploy.

## Custom domain
In the Vercel project, open Settings > Domains, add the domain, and set the DNS records Vercel shows at your registrar.

## Future backend
Replace imports from `portfolio.ts` with a loader that fetches the same shapes from your API, with loading and error states. Keep secrets on the server.
