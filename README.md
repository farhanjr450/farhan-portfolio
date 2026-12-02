# Mohamed Farhan — Portfolio

A responsive portfolio website built with **Vite + React**.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
farhan-portfolio-vite/
├── public/
│   └── images/
│       ├── hero-ui-mockup.png
│       ├── DreamHom-mockup.png
│       ├── E-commerce-mockup.png
│       ├── LMS-mockup.png
│       └── RMS-mockup.png
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── ProjectCard.jsx
│   │   └── SectionLabel.jsx
│   ├── data/
│   │   └── portfolio.js
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── vite.config.js
```

## Customise

- Update project content in `src/data/portfolio.js`.
- Replace image files in `public/images/` while keeping the same filenames, or update the image paths in the data file.
- Update contact email in `src/App.jsx`.
- Main design tokens and responsive breakpoints are in `src/styles.css`.

The two uploaded reference screenshots are used only as visual direction; they are not included as website assets.
