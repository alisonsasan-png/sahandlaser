# Preview 20 — Sahand Laser

## Purpose

An independent, Persian-first, responsive storefront prototype for Sahand Laser. Preview 20 uses the catalog and verified operational contact details available in Preview 19, while keeping its implementation, styling, and routes inside this directory.

## Pages

- `index.html`: industrial home page, process-led category discovery, featured products, services, and technical journal.
- `products.html`: all catalog products, category filters, live search, sort, product comparison, and inquiry-list actions.
- `product.html?code=...`: product image, recorded specs, applications, selection notes, attachments, related products, and inquiry action.
- `applications.html` and `chooser.html`: process-first discovery and a short category selector.
- `services.html` and `service.html?id=...`: consultation, installation, service, source/head assessment, training, and parts sourcing.
- `articles.html` and `article.html?id=...`: catalog knowledge articles.
- `contact.html`, `about.html`, `gallery.html`, `showroom.html`, `brands.html`, `downloads.html`, `basket.html`, and `compare.html`.
- `404.html`: local not-found page.

## Data and asset strategy

- `../preview-19/data.js` provides the existing catalog descriptions, 97 products, articles, projects, videos, downloads, and brands.
- `../preview-19/product-revision/product-inventory.json` provides the active product-image, drawing, and category mappings. Preview 20 reads these at runtime and does not edit Preview 19.
- Product assets rooted at `assets/...` are resolved under Preview 19; existing `../...` asset references resolve from the repository root. Original sources are preserved.
- The hero uses the existing ML-001 catalog image with the small supplied Sahand logo. Its alt text identifies the visible equipment accurately.
- Recorded product specs appear as recorded data. Missing specs stay missing; no prices, performance rates, dimensions, certifications, or delivery promises are fabricated.
- The inquiry form composes a WhatsApp message locally and opens it only after a separate user click. Site code does not submit form fields to a server or retain them. Basket and comparison selections stay in browser `localStorage`.
- Verified repository contact details are used: +98 31 3132 0012, +98 912 585 5548, and the listed Isfahan address.

## Visual and interaction system

Warm-white surfaces, deep navy, restrained red brand accents, local Vazirmatn font, equal image frames with `object-fit: contain`, responsive catalog cards, mobile navigation, accessible labels/skip link, keyboard-native controls, image fallbacks, reduced-motion support, inquiry basket, and up-to-four product comparison.

## Preview status and limitations

- Page metadata remains `noindex` because this is a preview folder; do not treat that as the production SEO configuration.
- The site depends on static JavaScript and the Preview 19 catalog files. Open the pages through GitHub Pages or a local HTTP server; `file://` is not supported for runtime data fetches.
- Product media and inherited descriptions still reflect the current catalog's source quality. The UI reports absent specs instead of filling gaps. Product identity and all inherited technical claims require model/source review before production publication.
- This build is an independent UI prototype; it does not add checkout, payment, CRM, server-side form processing, or a CMS.

## Validation and next handoff

Run `node --check preview-20/app.js` and `node preview-20/verify-preview20.mjs`. Validate all routes and inspect desktop/mobile renders on the deployed Preview 20 URL. Before production launch, confirm each product's exact identity and technical data, check external media/download links, approve privacy/legal copy, and replace preview `noindex` metadata with the site's approved production SEO values.

## Build and verification log — 2026-12-12

- Created the independent Preview 20 page shells, Persian RTL design system, catalog experience, product details, service/application pages, articles, gallery, contact flow, comparison, inquiry list, and 404 page. Work is contained in `preview-20/`; Preview 19 data and media remain unchanged.
- The hero uses the real ML-001 catalog image with its small logo. A mobile QA pass caught and fixed horizontal overflow in the header and a negative stacking layer that hid the hero image.
- `node --check preview-20/app.js` and `node --check preview-20/verify-preview20.mjs` pass. `node preview-20/verify-preview20.mjs` passes 18 route shells, 97 catalog records, every local effective product image and drawing, shared logo/font/favicon dependencies, interaction hooks, and responsive/accessibility rules.
- Browser QA confirmed the home page, ML-001 detail, the five-item cleaning category, article detail, applications, services, service detail, about, contact, inquiry list, comparison, gallery, brands, downloads, showroom, and 404 render. On a 363 CSS-pixel mobile viewport, page width stays within the viewport; search returned one match for `200` and zero for an unmatched term; the mobile menu and inquiry dialog opened and closed correctly.
- The product image and its small upper-left logo were visually checked on the ML-001 detail page. Other product main images and drawings were verified for local file presence; every visual variant has not been individually inspected.
- The connected browser presented a mobile-width viewport, so a desktop screenshot review remains open. External downloads and social/map destinations were not submitted or exhaustively checked. Technical specifications, product identity, and legal copy still need business-owner approval before production use.
- The final visual code is published on `main` as commit `5a29821`; GitHub Pages run `48955128740` completed successfully. Public Preview 20 routes and required scripts/data respond HTTP 200. After reload and image load, the public mobile screenshot at 363 CSS pixels showed the Sahand logo and ML-001 machine, with the primary buttons above the product image and no horizontal overflow. A desktop screenshot review remains open because the connected browser viewport was mobile-sized.
