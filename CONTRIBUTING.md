# Contributing to Rewind Video

Thanks for helping. This is a small project, so the process is light.

## Setup

No build step and no install:

```bash
git clone https://github.com/MostafaMedhat19/rewind-video-3d.git
cd rewind-video-3d
npx serve public
```

Open the printed address. Edit files in `public/` and refresh.

## Ground rules

- Keep it procedural. Please do not add image, texture or model files for the scene.
- Keep it dependency free. Three.js is already included.
- Test on a phone (or device emulation) as well as desktop. Touch controls must keep working.
- Keep the light version (`public/`) and the dark version (`public/dark/`) in step when a change applies to both.

## Quality checklist

- [ ] The aisle loads and you can walk end to end
- [ ] Picking up, spinning and putting back a tape works with mouse and touch
- [ ] No console errors
- [ ] Still smooth on a mid-range phone
- [ ] README or ROADMAP updated if behavior changed

## Pull requests

1. Fork and create a branch.
2. Make one focused change.
3. Fill in the pull request template with a screenshot or short clip for visual changes.

## Bugs and ideas

Use the issue forms. For bugs include your browser, device and what you expected to happen.
