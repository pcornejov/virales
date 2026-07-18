# 🇨🇱 Virales de Chile

El ranking definitivo de los videos más chistosos de Chile: sketches,
imitaciones y chascarros embebidos desde YouTube, ordenados por visitas e
impacto. De **31 minutos** a **Las Piñericosas**, con una estética retro
noventera/dosmilera. 100% humor, cero música.

🔗 **Sitio en vivo:** https://pcornejov.github.io/virales/

## ✨ Características

- **Ranking dinámico** — score combinado de visitas normalizadas (60%) e
  impacto cultural (40%).
- **Orden interactivo** — por ranking, visitas, impacto o año.
- **Filtro por categoría** — TV, Política, Sketch, Ícono, Imitaciones, Stand-up.
- **Embeds livianos** — se carga la miniatura primero y el iframe de YouTube
  solo al hacer click (rápido en móvil, sin cargar todos los videos de golpe).
- **Diseño retro chileno** — mobile-first y accesible.

## 🛠 Stack

- [Vite](https://vitejs.dev/) + [React 18](https://react.dev/)
- CSS puro (sin frameworks)
- Deploy automático a **GitHub Pages** vía GitHub Actions

## 🚀 Desarrollo local

```bash
npm install
npm run dev      # servidor de desarrollo
npm run build    # build de producción en dist/
npm run preview  # previsualiza el build
```

## 📦 Deploy

Cada push a `main` dispara el workflow `.github/workflows/deploy.yml`, que
construye el sitio y lo publica en GitHub Pages.

> **Requisito:** en *Settings → Pages*, la fuente debe estar en
> **"GitHub Actions"**.

## 📝 Datos

Los virales viven en [`src/data/virales.json`](src/data/virales.json). Cada
entrada tiene `titulo`, `youtubeId`, `anio`, `visitas`, `impacto`, `categoria`
y `descripcion`. Las cifras de visitas e impacto son estimaciones para armar el
ranking; los videos pertenecen a sus respectivos autores y se muestran
embebidos desde YouTube.

Para agregar un viral, añade un objeto al JSON con un `youtubeId` válido
(la parte después de `watch?v=`) y listo.
