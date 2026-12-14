# Okan Gökdağ — Bilingual EN⇄TR Translator & Localization Portfolio

Modern, minimalist, responsive, and fully bilingual (Turkish & English) personal portfolio website built with semantic HTML5, modern CSS3, and vanilla JavaScript.

## Project Structure

```text
okan-gokdag-portfolio/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── assets/
│   └── images/
│       └── README.txt
└── README.md
```

## Adding Your Local Images & CV

Drop your image files directly into `assets/images/` and your CV PDF into `assets/`:

- `assets/Okan-Gokdag-CV.pdf` (Downloadable CV PDF linked from the About Me section)
- `assets/images/profile.jpg` (Portrait photo, 4:5 ratio recommended)
- `assets/images/logo-game.png` (1:1 custom `EN ⇄ TR` Game Localization badge)
- `assets/images/logo-legal.png` (1:1 custom `EN ⇄ TR` Legal Translation badge)
- `assets/images/logo-subtitling.png` (1:1 custom `EN ⇄ TR` Subtitling badge)

The site automatically detects when these images are present and replaces the built-in SVG placeholders.

## Local Preview & Deployment

- **Local preview:** Open `index.html` directly in a browser or serve the folder with any static server (e.g., `npx serve .` or `python -m http.server`).
- **GitHub Pages / Vercel / Netlify:** Upload or connect this repository root directly—no build step is required.
