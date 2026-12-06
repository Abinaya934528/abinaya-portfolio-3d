# Abinaya G C — Cinematic 3D Portfolio

Premium React + Three.js world for **ABINAYA G C**.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

Production build:

```bash
npm run build
npm run preview
```

## Place your assets (required for photos, resume, custom GLB)

Drop files here — names must match:

| Asset | Path |
| --- | --- |
| Resume PDF | `public/Abinaya_GC_Resume.pdf` |
| Portrait 1 | `public/photos/abinaya-1.jpg` |
| Portrait 2 | `public/photos/abinaya-2.jpg` |
| Custom 3D character | `public/models/abinaya.glb` |

Until the GLB exists, the site uses a **temporary animated 3D character** (blue blazer, white top, black trousers, long dark hair). That placeholder is real Three.js geometry — not a static image.

Until photos and the PDF exist, those slots show honest placeholders. Email and LinkedIn stay empty until you add them in `src/data/portfolioData.js`.

Certificates: use **+ ADD CERTIFICATE**. Images persist in IndexedDB; metadata in localStorage.
