# Fast Preview 19 workflow

This helper handles the repeated product image fix: copying an approved image, updating exactly one product entry, and refreshing the data cache on both Preview 19 product pages.

```powershell
node .\tools\replace-preview19-image.mjs --code ML-002 --image 'C:\path\to\approved-image.jpg'
```

Preview the planned operation first with `--dry-run true`. Then start a local server from the repository root with `python -m http.server 8000` and inspect `http://localhost:8000/preview-19/products.html?cat=marking` or `http://localhost:8000/preview-19/product.html?code=ML-002`.

Review the exact changes with `git diff`. The helper never commits or pushes; publishing stays a separate step.
