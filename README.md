# IndyMotoPhoto website

Portfolio and booking site for IndyMotoPhoto, built with [Astro](https://astro.build).

    npm install
    npm run dev      # http://localhost:4321
    npm run build    # writes dist/

## Common edits

- **Add or reorder photos:** put the JPEG in `src/assets/photos/`, then add a line to `src/data/photos.ts`. Web sizes are made at build time.
- **Contact details and services:** `src/data/site.ts`.

## Booking form

The form on `/book/` uses Netlify Forms, so it only delivers once the site is hosted on Netlify. In the Netlify project, turn on form detection and add an email notification for the `booking` form to justin@indymotophoto.com.

Netlify deploys the site from the `main` branch on every push.
