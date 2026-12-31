# RFID Detective

English one-page site for RFID Research Group. Built with Next.js, TypeScript and local assets. Tested with Node 24. No environment variables or external services are required.

## Run locally

Run `npm ci` and `npm run dev` from this directory. For a production preview, run `npm run build` followed by `npm start` and open http://127.0.0.1:3000/. Use `npm run lint` to check the source.

## Publishing

Keep package.json at the project root when uploading to GitHub. Use the Next.js preset on Vercel. Alternatively, serve the contents of the built out directory from the root of a static web server. Do not upload the source archive to the public web root. Check the production domain in src/app/layout.tsx, public/sitemap.xml and public/robots.txt if you change away from rfiddetective.com.

## Editing

- src/components/Hero.tsx contains navigation, product title and rotation controls.
- src/components/Product.tsx contains the interactive card classification examples, four video stills and the prototype video player.
- src/components/Shop.tsx contains prices, FAQs and email enquiries. The buttons open the visitor’s mail app with Michelle’s address, the edition and fields for quantity and region. No online payments are taken.
- public/viewer.js handles rotation, navigation, card examples and the media dialog. The viewer supports drag, touch, arrow keys, Home, End and Space. It respects reduced motion and data saving preferences.
- public/media contains RRG artwork, the silent prototype video, four stills, the rendered viewer and local Geist fonts with the OFL license.
- src/app/globals.css controls typography, layout and breakpoints.

## Optional 3D source

The 360° sequence is an illustrative reconstruction based on visible prototype details. It is unsuitable for manufacturing or measurement. The on-screen card results are examples. Photographs come from the supplied video.

The pre-rendered assets are included. To regenerate them after editing the model, run these commands from this folder with Blender 4.3 and npm dependencies installed.

    blender -b -t 4 -P design/model.py -- all
    node design/pack.mjs

The Blender script renders 90 PNGs into frames. The packing script uses sharp to make a front view and ten 3×3 WebP sheets. The website needs only those packed images. No Blender installation is needed to host or view the site.
