# Preview 31 — Exploded-view component explorer

The product component section now uses a dedicated exploded-view illustration instead of reusing the catalog product photo. Numbered, keyboard-accessible markers on the illustration select the matching component in the adjacent list. Selecting a component displays its role, selection notes, and links to matching sales pages where those products exist.

## Artwork map

| Product family | Served artwork | Source master |
| --- | --- | --- |
| Cutting | `assets/exploded-view/cutting-v1.jpg` | `assets/exploded-view/cutting-v1.png` |
| Welding | `assets/exploded-view/welding-v1.jpg` | `assets/exploded-view/welding-v1.png` |
| Marking | `assets/exploded-view/marking-v1.jpg` | `assets/exploded-view/marking-v1.png` |
| Cleaning | `assets/exploded-view/cleaning-v1.jpg` | `assets/exploded-view/cleaning-v1.png` |
| Laser source | `assets/exploded-view/source-v1.jpg` | `assets/exploded-view/source-v1.png` |
| Cutting head | `assets/exploded-view/head-v1.jpg` | `assets/exploded-view/head-v1.png` |
| Chiller and parts | `assets/exploded-view/chiller-v1.jpg` | `assets/exploded-view/chiller-v1.png` |
| Nozzles and consumables | `assets/exploded-view/consumables-v1.jpg` | `assets/exploded-view/consumables-v1.png` |

The JPEGs are the web-sized versions; the PNG masters are retained beside them. Product-family artwork is shared by pages in that family. It is conceptual and does not claim exact factory geometry, internal construction, or placement for each model. The numbered markers map to the data-driven component list, while the list text and sales links are drawn from the repository catalog. Confirm model-specific compatibility and exact assembly with the manufacturer before ordering.

## Interaction and verification

- Clicking a numbered marker or the illustration selects the nearest component and updates its description and sales links.
- The component list remains available for keyboard and touch use.
- The dedicated DZ3015S page at `products/CT-004.html` uses the same cutting exploded artwork, with six matching markers and sales links; its script URL has a cache token.
- Existing smart product recommendations and available 3D previews remain in place.
- Cache tokens in `product.html` were advanced to load the updated CSS and JavaScript.
- Public verification: the CT-004 query routes to the DZ3015S page, loads the 1536px exploded image, and exposes six matching component markers and sales links. The WL-001 query loads its independent welding image, eight markers and component links. Both fit the 328px viewport without horizontal overflow.
- Rollback the full feature with `git revert 2fcec244 daa9e1cc 9146324b`; no existing artwork or source files were deleted.

## Product-specific cutting and welding artwork — 2026-12-28

The family-shared cutting and welding illustrations are now overridden by a distinct 1536 × 1024 JPEG for every product code in `exploded-product-manifest.json`. Matching full-resolution PNG masters are retained beside them:

- Cutting: CT-001 through CT-013.
- Welding: WL-001 through WL-010, WELD-1500, WELD-2000, and WELD-3000.

`product-v31.js` chooses the compact JPEG by product code, then draws interactive markers and the adjacent component list. Component entries include role/selection notes and a link to a relevant product or category page. The dedicated DZ3015S page (`products/CT-004.html`) points to its own CT-004 artwork and aligns its six markers to the displayed subsystems. Existing family assets and original product photos remain in place.

Each illustration was created using that product's catalog image as a visual reference and model-specific constraints (single/dual table, rotary, enclosure, tube cutter, handheld, QCW, jewelry, channel-letter, or robotic). The artwork is an AI-generated conceptual view of external subsystems, not a manufacturer CAD drawing. It must not be used to verify hidden construction, exact component placement, dimensions, or compatibility. Confirm those against the exact model's manufacturer drawing/BOM before sale or service.

The GitHub Pages workflow succeeded for commits 0398f5e9 and 1a48ab8b. All 26 manifest image URLs returned HTTP 200. Public browser verification covered CT-003, CT-004/DZ3015S, CT-009, WL-005, WL-008, WL-009, and WELD-3000; loaded product-specific images were 1536px wide and component/marker counts matched. The CT-004 reference page exposes six aligned interactive markers; the 3 kW source, BT240S head, FSCUT2000C controller, and CWFL-3000 chiller links all return HTTP 200. Marker selection and rotation were tested on the live page. Rollback the code and artwork with `git revert 1a48ab8b 0398f5e9`; pre-existing assets remain.
