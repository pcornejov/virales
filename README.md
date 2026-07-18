# 📺 Pichulonco — Sitio tributo

Sitio tributo a **Pichulonco Tulahuena**, el indio pícaro animado en Flash
por GrupoLocal (2001–2004), pieza fundacional del humor de internet chileno.
Videoteca con capítulos embebidos desde YouTube, historia del fenómeno y
frases típicas, todo con estética de televisor CRT noventero (barras SMPTE,
estática, fósforo verde).

🔗 **Sitio en vivo:** https://pcornejov.github.io/virales/

## ✨ Características

- **Hero televisor CRT** — OSD estilo VHS (● REC / EN VIVO / hora real),
  título en fósforo verde con estática animada.
- **Videoteca embebida** — cada episodio es un mini-televisor; el iframe de
  YouTube carga solo al hacer click (rápido en móvil).
- **Sección personaje** — historia del fenómeno y frases típicas en formato
  teleprompter/subtítulos de TV.
- **Accesible** — contraste AA, `prefers-reduced-motion` respetado,
  mobile-first sin overflow horizontal.

## 🛠 Stack

- [Vite](https://vitejs.dev/) + [React 18](https://react.dev/)
- CSS puro (sin frameworks) — sistema visual "TV noventera chilena"
- Deploy automático a **GitHub Pages** vía GitHub Actions

## 🚀 Desarrollo local

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # build de producción en dist/
npm run preview  # previsualiza el build
```

## 📦 Deploy

Cada push a `main` dispara `.github/workflows/deploy.yml`, que construye el
sitio y lo publica en GitHub Pages (fuente: GitHub Actions).

## 📝 Datos

Todo el contenido vive en [`src/data/episodios.json`](src/data/episodios.json):
`historia` (párrafos HTML), `frases` (lista) y `episodios` (id de YouTube,
titulo, anio, descripcion). Los IDs se verifican con la API oEmbed de YouTube
antes de agregarse — solo entran videos embebibles.

Sitio hecho por fans, sin afiliación con GrupoLocal. Los videos pertenecen a
sus autores.
