# Lumen Motors

A responsive, single-page website for **Lumen**, a fictional electric vehicle company. Built with plain HTML, CSS, and JavaScript; no build step is needed, and the site can be hosted on GitHub Pages.

## Preview

Open `index.html` in a browser, or serve the project folder with a local static server.

## Features

- Responsive layout with mobile navigation
- Custom inline SVG vehicle illustrations (no image downloads)
- Vehicle lineup, brand story, and charging sections
- Interactive reservation dialog with model selection and a demo-only form
- Reduced-motion support and basic accessibility labels

## Run locally

No install is required. Open `index.html` directly, or run a local static server in this folder, for example:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a GitHub repository and add these project files.
2. Open **Settings → Pages** in the repository.
3. Choose **Deploy from a branch**, select `main` and `/ (root)`, then save.

GitHub Pages will publish the site at the repository's Pages URL.

## Notes

Lumen and all vehicle names are fictional. Vehicle range, speed, payload, and charging figures are illustrative copy, not production specifications. The reservation form is a front-end demo and does not send or store submissions. Google Fonts are loaded remotely, with system sans-serif fallbacks.

## License

This project is released under the MIT License. See [LICENSE](LICENSE).

