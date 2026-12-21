# Clover Studio – Christmas Special

A small showcase website for Clover Studio's Christmas Special: custom digital greeting cards, photo greeting cards, invitation cards and combo sets. Customers browse designs, preview them and order on WhatsApp.

Built with plain HTML, CSS and JavaScript. No build step.

## Files

- `index.html`: page structure
- `style.css`: all styles (light and dark mode)
- `script.js`: categories, prices, designs, gallery filter, preview popup, WhatsApp order form, Christmas countdown, snow
- `images/`: logo, Santa artwork, and `designs/` for your card designs

## Adding your real designs

1. Put each design image in `images/designs/` (portrait 3:4 works best, e.g. 900 × 1200 px).
2. In `script.js`, find the `DESIGNS` list and set `img` for that design:
   ```js
   { id: "g1", cat: "greeting", name: "Classic Pine", img: "images/designs/greeting-1.jpg", ... }
   ```
3. To add more designs, copy a line and give it a new `id`. `cat` must be `greeting`, `photo`, `invitation` or `combo`.

Prices and the WhatsApp number are at the top of `script.js`.

## Publish free on GitHub Pages

1. Create a new GitHub repository and upload all these files (keep the folders).
2. Go to **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
3. Your site will be live at `https://<username>.github.io/<repo-name>/` in a minute or two.

© 2026 Clover Studio
