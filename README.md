<div align="center">

<img src="assets/banner.png" alt="Rewind Video: a procedural 3D video rental store built with Three.js" width="100%">

<br>

[![Three.js](https://img.shields.io/badge/Three.js-r160-000000?style=flat-square&logo=threedotjs&logoColor=white)](https://threejs.org)
[![WebGL](https://img.shields.io/badge/WebGL-3D-990000?style=flat-square&logo=webgl&logoColor=white)](#)
[![No build step](https://img.shields.io/badge/Build%20step-none-2E9B6F?style=flat-square)](#)
[![100% procedural](https://img.shields.io/badge/Assets-100%25%20procedural-E11D2A?style=flat-square)](#)
[![Mobile ready](https://img.shields.io/badge/Mobile-ready-2563EB?style=flat-square)](#)
[![License](https://img.shields.io/badge/License-MIT-16324F?style=flat-square)](LICENSE)
[![Contributions welcome](https://img.shields.io/badge/Contributions-welcome-7C3AED?style=flat-square)](CONTRIBUTING.md)

**A tiny 3D video rental store that runs in your browser. Walk the aisles, pick up a tape, read the back, rent it.**

### [▶ Open the live demo](https://rewind-video-3d.vercel.app/)

<sub>Works on desktop and phones. Light mode at <a href="https://rewind-video-3d.vercel.app/">/</a>, dark mode at <a href="https://rewind-video-3d.vercel.app/dark/">/dark/</a>.</sub>

<br><br>

<a href="assets/rewind-video-demo.mp4">
  <img src="assets/rewind-video-demo.gif" alt="Walking down the aisles of the Rewind Video store" width="100%">
</a>

<sub>Walking the aisles · click the animation to watch the higher-quality MP4</sub>

[About](#about) • [Features](#features) • [How it works](#how-it-works) • [Getting started](#getting-started) • [Project structure](#project-structure) • [Roadmap](ROADMAP.md) • [Contributing](CONTRIBUTING.md)

</div>

---

## About

**Rewind Video** is a love letter to the old video store. You walk down a long aisle lined with shelves, the genre signs hang from the ceiling, and every tape on the shelf is a real object you can pick up, turn around and read.

Everything is generated in code. There are no 3D models, no textures and no image files: the shelves, the lights, the floor, the signs and all 128 tape covers are built at runtime with [Three.js](https://threejs.org). That keeps the whole app small, fast to load and easy to read.

## Features

- 🎞️ **128 generated tapes** across 8 genre sections, each with its own title, cast, rating, blurb and cover art
- 🚶 **Walk the aisle** with the scroll wheel, drag, swipe or on-screen buttons, with smooth easing and a gentle look-around
- 🖐️ **Pick up any tape**: it slides off the shelf, floats to the camera and opens an info card
- 🔄 **Spin the tape** by dragging while it is in your hands
- 🌗 **Light and dark versions** of the store
- 📱 **Mobile friendly**: touch controls, a responsive info card and a pixel ratio cap to keep phones cool
- ⚡ **Fast**: one instanced mesh for all shelf tapes, a single canvas texture atlas for the covers, and a custom fog shader
- 🧩 **No build step, no dependencies to install**: plain HTML and ES modules

## How it works

1. **Catalog.** A seeded random generator builds the catalog: 8 genres with 16 titles each, plus cast, rating and a short blurb per genre. The same seed always gives the same store.
2. **Cover atlas.** Every cover is painted once onto a single 2D canvas (poster layout, genre colors, title type) and uploaded as one texture. Tapes reference a cell in that atlas.
3. **Shelves.** The store is a long box room. Shelves, ceiling lights, genre signs and the floor are simple meshes. Tapes are one `InstancedMesh` with a custom shader that reads the atlas cell and blends into the fog.
4. **Movement.** Wheel, drag and buttons move a target position along the aisle. The camera eases toward it and the section label updates as you cross each genre.
5. **Picking.** A tap casts a ray into the instanced tapes. The hit tape is copied into a separate "hero" mesh that animates from its shelf slot to the camera while the info card slides in.

## Preview

<div align="center">
<img src="assets/screenshots/aisle.png" alt="Close-up of the shelves with generated tape covers" width="720">
<br><br>
<img src="assets/screenshots/pick-a-tape.png" alt="A tape pulled off the shelf" width="720">
<br><br>
<img src="assets/screenshots/dark-mode.png" alt="Dark mode of the store" width="720">
<br><br>
<img src="assets/screenshots/mobile.png" alt="The store on a phone" width="240">
</div>

## Getting started

There is **no build step and nothing to install**. It is plain HTML and ES modules, with Three.js included in the repo.

### Prerequisites

- A modern browser with WebGL (Chrome, Edge, Safari, Firefox)
- Any static file server (ES modules cannot load from `file://`)

### Run locally

```bash
git clone https://github.com/MostafaMedhat19/rewind-video-3d.git
cd rewind-video-3d
npx serve public
```

Then open the address it prints. Python works too: `python -m http.server 4173 --directory public`.

### Deploy

The `public` folder is the whole site. Drop it on any static host: Vercel, Netlify, GitHub Pages or Cloudflare Pages.

## Controls

| Action | Desktop | Mobile |
|---|---|---|
| Walk the aisle | Scroll wheel, drag up/down, or the ▲ ▼ buttons | Swipe up/down, or the ▲ ▼ buttons |
| Look left/right | Drag sideways | Swipe sideways |
| Pick up a tape | Click it | Tap it |
| Spin the tape | Drag while it is open | Swipe while it is open |
| Put it back | "Put it back" button or Esc | "Put it back" button |

## Project structure

```
rewind-video-3d/
├── .github/                   # Issue forms and PR template
├── CONTRIBUTING.md            # How to contribute
├── CODE_OF_CONDUCT.md         # Community standards
├── ROADMAP.md                 # Ideas and starter tasks
├── SECURITY.md                # Reporting problems
├── LICENSE                    # MIT license
├── assets/                    # README banner, demo and screenshots
└── public/                    # The whole site
    ├── index.html             # Light version: markup, styles, UI
    ├── main.js                # Catalog, scene, tapes, movement, picking
    ├── three.module.min.js    # Three.js (MIT)
    ├── fonts/                 # UI font files
    └── dark/                  # Dark version
```

## Roadmap

Ideas and approachable starter tasks live in [`ROADMAP.md`](ROADMAP.md): more genres, sound, a rental counter, keyboard walking and more.

## Contributing

Contributions are welcome: code, bug reports, design ideas and mobile testing all help.

1. Read [`CONTRIBUTING.md`](CONTRIBUTING.md).
2. Check [`ROADMAP.md`](ROADMAP.md) and the existing [issues](https://github.com/MostafaMedhat19/rewind-video-3d/issues).
3. Open an issue before a large change so we can agree on scope.
4. Send a focused pull request using the template.

Participation is governed by the [Code of Conduct](CODE_OF_CONDUCT.md).

## Author

Rewind Video is designed and built by **[Mostafa Medhat](https://github.com/MostafaMedhat19)**. Community contributions are welcome and stay credited through Git history.

## Star history

<div align="center">
  <a href="https://star-history.com/#MostafaMedhat19/rewind-video-3d&Date">
    <img src="https://api.star-history.com/svg?repos=MostafaMedhat19/rewind-video-3d&type=Date" alt="Rewind Video star history" width="100%">
  </a>
</div>

If you like it, a ⭐ on the repo helps a lot.

## License

Distributed under the [MIT License](LICENSE). [Three.js](https://github.com/mrdoob/three.js) is MIT licensed by its authors.

---

<div align="center">
<sub>Built for anyone who misses wandering a video store on a Friday night.</sub>
</div>
