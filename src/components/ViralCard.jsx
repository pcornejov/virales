import { useState } from 'react'

const MEDALS = { 1: '🥇', 2: '🥈', 3: '🥉' }

function formatViews(n) {
  if (n >= 1_000_000) {
    const m = n / 1_000_000
    return (m >= 10 ? Math.round(m) : m.toFixed(1).replace('.0', '')) + 'M'
  }
  if (n >= 1_000) return Math.round(n / 1000) + 'K'
  return String(n)
}

export default function ViralCard({ item, posicion, sort }) {
  const [playing, setPlaying] = useState(false)

  const medal = MEDALS[posicion]
  // hqdefault exists for virtually every video; maxres often 404s on old clips.
  const thumb = `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`
  const watchUrl = `https://www.youtube.com/watch?v=${item.youtubeId}`
  const embedUrl = `https://www.youtube-nocookie.com/embed/${item.youtubeId}?autoplay=1&rel=0`

  // The number highlighted depends on the active sort, so the ranking "reads" right.
  const metricLabel =
    sort === 'impacto'
      ? `${item.impacto} impacto`
      : sort === 'anio'
        ? `Año ${item.anio}`
        : `${formatViews(item.visitas)} visitas`

  return (
    <li className={'card' + (posicion <= 3 ? ' card--top' : '')}>
      <div className="card__rank" aria-hidden="true">
        {medal ? <span className="card__medal">{medal}</span> : null}
        <span className="card__num">#{posicion}</span>
      </div>

      <div className="card__media">
        {playing ? (
          <iframe
            className="card__iframe"
            src={embedUrl}
            title={item.titulo}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            className="card__thumb"
            onClick={() => setPlaying(true)}
            style={{ backgroundImage: `url(${thumb})` }}
            aria-label={`Reproducir: ${item.titulo}`}
          >
            <span className="card__play" aria-hidden="true">▶</span>
          </button>
        )}
      </div>

      <div className="card__body">
        <div className="card__header">
          <h2 className="card__title">{item.titulo}</h2>
          <span className="card__cat">{item.categoria}</span>
        </div>

        <p className="card__desc">{item.descripcion}</p>

        <div className="card__stats">
          <span className="stat stat--main">{metricLabel}</span>
          <span className="stat">👁 {formatViews(item.visitas)}</span>
          <span className="stat">📅 {item.anio}</span>
          <span className="stat">
            <span className="impact-bar" aria-hidden="true">
              <span
                className="impact-bar__fill"
                style={{ width: `${item.impacto}%` }}
              />
            </span>
            💥 {item.impacto}
          </span>
          <a className="stat stat--link" href={watchUrl} target="_blank" rel="noreferrer">
            YouTube ↗
          </a>
        </div>
      </div>
    </li>
  )
}
