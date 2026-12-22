# Hossam — Software Showreel

A 30-second, 1080 × 1920 Remotion composition at 30 fps. The showreel uses a dark gold visual system, animated founder profile, three capability showcases, a connected services tree, and a `DM NOW` close.

## Render locally

```sh
npm ci
npm run typecheck
npm run build
npm run render
```

The final H.264 video is written to `out/showreel.mp4`. Rendering requires FFmpeg and a supported Chrome/Chromium browser. Remotion downloads its browser when necessary; `CHROME_BIN` can point to an existing browser executable.

The avatar preparation script prefers uploaded files named `file_000000005d0c8210b10967d84*`, `public/avatar.jpg`, or `avatar.jpg`, then checks image assets in the repository. If no image is found, the video uses the designed monogram placeholder.

Customize names, positioning, hook text, services, badges, and output dimensions in `src/config/showreelConfig.ts`.

## GitHub Actions

`.github/workflows/render-video.yml` runs on every push to any branch and on manual dispatch. It type-checks and bundles the composition, renders and verifies the MP4 dimensions and frame rate, then uploads `out/showreel.mp4` as the `showreel-mp4` artifact for 30 days.
