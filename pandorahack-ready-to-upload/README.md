# PandoraHack

English product catalogue for RFID Research Group. This build presents four concepts, eight rendered illustrations, a comparison page, regional distributor contacts and email enquiries. It does not take orders. The separate offline HTML preview is for review only.

## GitHub and Vercel

1. Compare your current branch with this project first. This update is based on the saved Next.js edition. If the deployed directory contains only static HTML, use a separate Vercel preview project with the Next.js preset before changing production.
2. Extract the ZIP once. The root contains package.json, src and public. Upload those contents into the existing pandorahack-ready-to-upload directory on a preview branch. Avoid an extra nested folder and leave sibling projects unchanged.
3. Use pandorahack-ready-to-upload as the Vercel Root Directory and the Next.js framework preset. Use default build and output settings. Set NEXT_PUBLIC_SITE_URL to the production HTTPS origin with no trailing slash. The fallback is https://pandorahack.com. Match this to the primary domain, redirect the other hostname and confirm all canonical URLs and sitemap.xml.
4. Check the preview against GOOGLE-REVIEW.md. Test four product views, the comparison page, external destinations, and email drafts on mobile and desktop. Verify that the previous sample URLs return 404 and that no old static files remain available. Promote only after review.

## Local checks

Use Node.js 22 LTS and the included lockfile.

```sh
npm ci
npm run dev
```

For production testing, stop the development server, then run:

```sh
npm run lint
npm run build
npm start
```

Open http://localhost:3000. Product data, enquiry address, distributor mappings and USD prices in cents are in src/lib/series.ts. Concept images are in public. Replace them with verified assets once available. The browser controls are in public/controls.js. Legacy page stubs intentionally return 404 to retire the old samples when updating an existing checkout of the project.

## Sales status

All prices are null. Leave PANDORA_CHECKOUT_ENABLED and PANDORA_LIVE_CHECKOUT_ENABLED unset. No Stripe credentials are required to run this catalogue. The inherited server integration is dormant. It does not automate stock, taxes, shipping charges, fulfillment, webhooks or order email. Keep secrets outside the repository. Configure STRIPE_SECRET_KEY and STRIPE_ALLOWED_COUNTRIES only in an appropriate server environment if commerce is developed later.

Before accepting payments, implement and test the complete order flow, including signed payment events. Approve the seller identity, price, actual stock, countries served, shipping, taxes, returns and privacy terms. Update all availability text and terms together. Review the deployed site again before submitting any ads or shopping feed.
