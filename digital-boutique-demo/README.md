# Digital Boutique — internship concept

Unofficial demonstration only. No real products, payments, accounts, bookings, company systems or data. State resets on reload; Reset demo is also available in Account. Do not publish branded or internal material without company approval. GitHub Pages is normally public; the noindex hint is not access control.

## Run locally
Open index.html in a browser, or use `python -m http.server 8000` in this directory and open http://localhost:8000.

## Deploy
1. Create a repository called `digital-boutique-demo` on GitHub (public for GitHub Free, only if approved).
2. Upload all files in this directory to the root of the `main` branch (not the ZIP or enclosing folder).
3. Settings > Pages > Build and deployment > Deploy from a branch > main > / (root) > Save.
4. When deployment succeeds, open the URL in Settings > Pages.

On iPhone, open in Safari, tap Share and Add to Home Screen. No App Store installation or offline mode is provided.

## Demo walkthrough
Home > Explore > search Silk > save to wishlist > Account > My wishlist > Orders & returns > request a return > Services > request a sample boutique appointment > Stories.

## Files
- index.html: page shell
- style.css: layout and design
- app.js: screens and mock interactions
- manifest.webmanifest and icon PNGs: home screen metadata
- .nojekyll: static hosting
