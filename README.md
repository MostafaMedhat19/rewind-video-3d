# Rewind Video

A tiny 3D video rental store that runs in your browser. Walk the aisles, pick up a tape, read its info card and "rent" it.

Everything is procedural: the shelves, the signs, the floor and every tape cover are generated in code with [Three.js](https://threejs.org). There are no models, textures or images to download, so it loads fast and works on phones.

- **Light mode:** `/`
- **Dark mode:** `/dark/`

## Controls

| Action | Desktop | Mobile |
| --- | --- | --- |
| Walk the aisle | Scroll wheel, or drag up/down, or the up/down buttons | Swipe up/down, or the up/down buttons |
| Look left/right | Drag sideways | Swipe sideways |
| Pick up a tape | Click it | Tap it |
| Spin the tape | Drag while it is open | Swipe while it is open |
| Put it back | "Put it back" button or Esc | "Put it back" button |

## Run it locally

No build step. Any static file server works:

```bash
npx serve public
```

Then open the printed address.

## Deploy

The `public` folder is the whole site. Drop it on any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages).

## Structure

```
public/
  index.html            light version (UI + styles)
  main.js               scene, tapes, camera, interaction
  three.module.min.js   Three.js (MIT)
  fonts/                UI font files
  dark/                 dark version
```

## License

MIT. See [LICENSE](LICENSE). Three.js is MIT licensed by its authors.
