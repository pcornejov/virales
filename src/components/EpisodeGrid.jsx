import EpisodeCard from './EpisodeCard.jsx'

export default function EpisodeGrid({ episodios }) {
  return (
    <section className="epgrid" id="episodios">
      <div className="container">
        <header className="epgrid__header">
          <div className="smpte-bars smpte-bars--thin" aria-hidden="true"></div>
          <h2 className="epgrid__title">Programación</h2>
          <p className="epgrid__subtitle">
            La videoteca completa: {episodios.length} capítulos rescatados del VHS
          </p>
        </header>

        <div className="epgrid__grid">
          {episodios.map((ep, i) => (
            <EpisodeCard key={ep.id} ep={ep} numero={i + 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
