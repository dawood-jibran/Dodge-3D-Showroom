# Dodge — Unofficial Editorial Showroom

A minimalist, multi-page redesign of our **IICT final project** (FAST-NUCES, Chiniot-Faisalabad) featuring a soft warm-stone light/dark theme, glassmorphic floating bottom dock, scroll-reveal animations, editorial photography, and an interactive **Three.js 3D clearcoat studio** with live `.glb` / `.gltf` model loading.

[License: MIT](https://www.google.com/search?q=LICENSE)





## Live Demo

**[dawood-jibran.github.io/Dodge-Unofficial-Website](https://www.google.com/search?q=https%3A%2F%2Fdawood-jibran.github.io%2FDodge-Unofficial-Website%2F)**

## Highlights

- **Home (7 Sections):** Full-scale hero with an interactive 3D studio (6 clearcoat paint finishes, camera presets including **Top**, **Stripes**, **Lights**, **Spin**, live **Azimuth** HUD, and **Load Real .GLB**), key specs strip, widebody gallery, featured lineup cards, driver cockpit split, **Powertrain Architecture** tiles, and heritage preview.
- **Models:** Category filtering (*All*, *Muscle*, *Electric*, *SUV*), glassmorphic **Details** modal with full specs, **Side-by-Side Specifications** table, and interactive **Head-to-Head** 2-model comparison.
- **Heritage:** Full **1897–2026** chronological timeline with era filtering and **Defining Powerplants** spotlight.
- **Contact:** Inquiry form with live validation and toast feedback, FAQ accordion, and project credits.
- **Design System:** Soft alabaster light theme (`#ECECE8`) with matching dark toggle, frosted glassmorphism, high-contrast floating bottom dock navbar, top scroll-progress bar, and `IntersectionObserver` scroll-reveal animations.

## Repository Structure

```text
Dodge-Unofficial-Website/
├── css/
│   └── styles.css
├── images/
│   ├── charger-daytona.jpg
│   ├── charger-scatpack.jpg
│   ├── cockpit-interior.jpg
│   ├── durango-hellcat.jpg
│   ├── hellcat-widebody.jpg
│   └── heritage-1970.jpg
├── js/
│   ├── app.js
│   ├── data.js
│   └── studio3d.js
├── models/
│   └── README.md
├── .gitignore
├── index.html
├── LICENSE
└── README.md
```

## Using a Real 3D Dodge Model

Click **Load Real .GLB** on the Home page to preview any `.glb` or `.gltf` Dodge model (for example, from Sketchfab) — it automatically scales and centers on the turntable. See [models/README.md](https://www.google.com/search?q=models%2FREADME.md) for instructions on auto-loading `models/dodge.glb` on GitHub Pages.

## Running Locally

No build step or package manager required:

```bash
git clone https://github.com/dawood-jibran/Dodge-Unofficial-Website.git
cd Dodge-Unofficial-Website
```

Open `index.html` directly in your browser (or serve the folder with VS Code Live Server).

## Contributors

- **Muhammad Dawood** — [@dawood-jibran](https://github.com/dawood-jibran)
- **Dawood Khalid** — [@f253060-gif](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2Ff253060-gif)
- **Faisal Ali** — [@f253078-eng](https://www.google.com/search?q=https%3A%2F%2Fgithub.com%2Ff253078-eng)

## Disclaimer

Unofficial fan-made student project created for educational purposes (FAST-NUCES IICT). Not affiliated with or endorsed by Dodge or Stellantis. Vehicle specifications are referenced from publicly published Dodge and Car and Driver sources.

## License

This project is licensed under the **MIT License** — see the [LICENSE](https://www.google.com/search?q=LICENSE) file for details.
