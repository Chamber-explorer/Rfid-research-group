# ChipHacking

Independent English-language hardware security research and learning website. Built with Astro and TypeScript.

## Run locally

Install Node.js 24, then run `npm ci`, followed by `npm run dev`. Open the local URL shown in the terminal.

Run `npm test` to check types, build the static site and verify local links. The output is in `dist/`.

## GitHub and Vercel

Upload the contents of this folder to a new GitHub repository. Include package-lock.json, src, public, scripts and configuration files. Exclude node_modules, dist, .astro, .vercel and private environment files.

Import the new repository into a separate Vercel project. Select Astro, use `npm run build` and output directory `dist`. The first deployment may be Production. Keep indexing disabled until editorial review and domain setup are complete.

## Content and inquiries

Articles, lessons and tool references live in src/content. Draft content is visible in the default build and labeled Draft. Set status to published only after review. PUBLIC_INDEXABLE=true enables indexing for published content outside Vercel Preview. Configure this only when ready to launch.

All partnership contacts use michelle@rfidresearchgroup.com, defined once in src/lib/site.ts. Each form opens a prefilled draft with its own subject in the visitor’s email app. The visitor sends it. No server receives submissions. Direct links and a copy fallback are available. Review the inquiry privacy notice before launch.

ChipHacking is an independent brand. Review draft editorial content and legal notices before public launch.

## Photography

The homepage hero and ten editorial illustrations are AI-generated photo-style assets, not documentary images of partner facilities, personnel, or tested products. The images in public/photos are responsive WebP pairs. Each article maps its art field to a corresponding filename and description in src/components/Photo.astro.
