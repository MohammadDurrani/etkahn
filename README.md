# Etkahn

A static Astro site for Etkahn, with Home, Services, About, Work, and Contact pages.

## Run locally

Use Node.js 22.19 or later.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

`npm run build` writes the static site to `dist/`. For local testing of the contact endpoint alongside the built pages, run `npx wrangler dev` after the build. Wrangler simulates email delivery locally. The canonical origin is set in `astro.config.mjs`.

## Deploy to Cloudflare Workers

In the `etkahn` Worker's **Settings → Builds**, connect the GitHub repository with `main` as the production branch. Use the repository root, `npm run build` as the build command, and `npm run deploy` as the deploy command. For a manual deployment, run `npm run build` followed by `npm run deploy`. Use `npm run deploy:dry-run` to validate the bundle locally.

## Add portfolio media

Put approved artwork or screenshots in `public/media/projects/` and add the project in `src/data/projects.ts`. The `visual` appears on the case study and in the featured panel. The optional `previewVisual` appears on homepage and Work cards. Give each project a short `teaser` for those cards.

```ts
visual: { type: 'image', src: '/media/projects/example.webp', alt: 'A description of the screenshot.' },
previewVisual: { src: '/media/projects/example-preview.webp', alt: '' },
```

For a private project, set `visual` to a schematic with a `hub` and `nodes`. Without a custom preview, cards use the project image or a compact graphic for schematics. Keep the subject centered in preview artwork so it works in both wide and taller cards. Set `featuredProjectId` to switch the feature. The ERP project is eligible for the feature once its approved copy is present and written approval is recorded in `src/data/content.ts`.

## Contact delivery

The form posts to `/api/contact`. The Worker validates the submission, rate-limits by client IP, and sends to `hello@etkahn.com` through the Cloudflare email binding. Replies go to the visitor’s address. The direct email link works with JavaScript disabled.

Verify that Cloudflare Email Service can send from `website@etkahn.com` to the verified destination `hello@etkahn.com`. Cloudflare Email Routing forwards the domain aliases to the verified Gmail inbox. In Gmail, create filters under **Settings → See all settings → Filters and Blocked Addresses** and apply the corresponding labels.

| Gmail search criteria | Label |
| --- | --- |
| `to:hello@etkahn.com` | Hello |
| `to:billing@etkahn.com` | Billing |
| `to:support@etkahn.com` | Support |
| `to:mohammad.durrani@etkahn.com` | Mohammad Durrani |

Test the form and forwarding rules after deployment.
