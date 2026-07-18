import { useState } from 'react'

export default function EpisodeCard({ ep, numero }) {
  const [playing, setPlaying] = useState(false)

  return (
    <article className="epcard">
      <div className="epcard__tv crt-frame crt-frame--mini">
        <div className="crt-frame__screen">
          {playing ? (
            <iframe
              className="epcard__iframe"
              src={`https://www.youtube-nocookie.com/embed/${ep.id}?autoplay=1&rel=0`}
              title={ep.titulo}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              className="epcard__play"
              style={{
                backgroundImage: `url(https://i.ytimg.com/vi/${ep.id}/hqdefault.jpg)`,
              }}
              onClick={() => setPlaying(true)}
              aria-label={`Reproducir: ${ep.titulo}`}
            >
              <span className="epcard__osd">▶ PLAY</span>
            </button>
          )}
          <div className="static-overlay" aria-hidden="true"></div>
        </div>

        <div className="crt-frame__panel" aria-hidden="true">
          <span className="crt-frame__knob"></span>
          <span className="crt-frame__knob crt-frame__knob--small"></span>
          <span className="crt-frame__speaker"></span>
          <span className="crt-frame__led"></span>
        </div>
      </div>

      <footer className="epcard__plate">
        <span className="epcard__channel">Canal 2 — Episodio {numero}</span>
        <h3 className="epcard__name">{ep.titulo}</h3>
        <span className="epcard__meta">
          {ep.anio}
          {ep.descripcion ? ` · ${ep.descripcion}` : ''}
        </span>
      </footer>
    </article>
  )
}
