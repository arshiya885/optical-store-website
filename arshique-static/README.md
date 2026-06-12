# Arshique Luxe Vision — Static Website

A plain HTML / CSS / JS version of the site. No build tools, no frameworks.

## Run
Just open `index.html` in your browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Files
- `index.html` — Home
- `products.html` — Frames & services
- `about.html` — Our story
- `reviews.html` — Customer reviews
- `contact.html` — Contact info + form
- `css/styles.css` — All styles
- `js/main.js` — Shared header/footer, mobile menu, form handler
- `assets/` — Logo & photography

Header and footer are injected by `js/main.js` so you only need to edit them in one place.
