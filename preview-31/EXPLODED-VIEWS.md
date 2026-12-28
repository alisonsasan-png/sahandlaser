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
- Rollback: revert the commit containing this change with `git revert <commit-sha>`; no existing artwork or source files were deleted.
