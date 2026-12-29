# Carlos Cubillos — Desert world

An interactive 3D portfolio landing page. You drive a silver **2012 SsangYong Kyron** through a stylized Desierto Florido — the flowering desert around Vallenar — along a chronological Experience route (PUCV, WiTi, Telefónica, Shopify, BC Tecnología) plus project pavilions. A giant sculptural **CC** landmark (Carlos Cubillos) sits on a hill as the brand seal of the world. The UI is bilingual: Spanish by default, with an ES/EN toggle (saved in `localStorage`, or `?lang=en`).

Art direction: **Desierto Florido Estilizado** — Atacama in bloom, with a Bruno Simon / Pixar tactile craft feel. Inspired by [bruno-simon.com](https://bruno-simon.com/). Built with Vite, React, TypeScript, React Three Fiber, drei, and Rapier physics. Every mesh is procedural low-poly — no paid or copyrighted models. The Kyron is a hand-modelled first-generation facelift (sloping hatch, oval chrome grille, swept headlights, roof rails, wheel arches, six-spoke alloys, silver metallic with clearcoat).

Renderer follows Three.js defaults: ACES Filmic tone mapping, sRGB output, PCF soft shadows, a local RoomEnvironment for metallic paint, and a capped device pixel ratio. Stylized wrap/rim lighting, a shader sky with fbm clouds, GPU-instanced grass and flowers that part for the car, and optional desktop post (bloom, vignette, SMAA) behind a HUD quality toggle. Rapier runs a 60Hz step with interpolation so driving stays smooth on 60Hz and 120Hz displays.

Live path after GitHub Pages deploy: `https://<user>.github.io/world/`

## Run locally

```bash
npm install
npm run dev
```

Open [http://127.0.0.1:43173/world/](http://127.0.0.1:43173/world/). The Vite `base` is `/world/`, so the app is not served at `/`.

```bash
npm run build
npm run preview
```

`npm run preview` also serves at `/world/` on port `43173`.

### Controls

| Input | Action |
| --- | --- |
| WASD or arrow keys | Drive |
| Space | Brake |
| R | Respawn at the compass |
| Touch joystick | Drive on phones |
| Sound on / off | Optional engine hum + zone chime |
| High quality | Desktop bloom / vignette / SMAA |

There is a **Skip to simple version** button on the intro (and in the HUD) for an accessible HTML page of the same content. Append `?simple=1` to force it. If WebGL is missing, the simple view opens on its own.

## Deploy

The workflow in `.github/workflows/deploy.yml` builds the site and uploads `dist` to GitHub Pages.

1. Enable **GitHub Pages** for the repository, source **GitHub Actions**.
2. Push `main`.
3. The site is expected under the `/world/` base. If this repository is named `world` on a user account, the URL is `https://<user>.github.io/world/`.

## Placeholders

- Reflex Chile and the Valorant companion have no public repo links yet.

## Stack

- Vite 8 + React 19 + TypeScript
- `@react-three/fiber`, `@react-three/drei`, `@react-three/rapier`
- Web Audio for optional SFX (no audio files)
