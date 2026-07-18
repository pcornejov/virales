export default function Hero({ total }) {
  return (
    <header className="hero">
      <div className="hero__scanlines" aria-hidden="true" />
      <div className="hero__inner container">
        <p className="hero__kicker">✷ El sitio oficial de los ✷</p>
        <h1 className="hero__title">
          <span className="hero__title-line">VIRALES</span>
          <span className="hero__title-line hero__title-line--accent">DE CHILE</span>
        </h1>
        <p className="hero__subtitle">
          El ranking definitivo de los videos más chistosos de Chile.
          Sketches, imitaciones y chascarros que sacaron carcajadas a todo un
          pais — {total} clasicos del humor rankeados por visitas e impacto. 🇨🇱
        </p>
        <div className="hero__badges">
          <span className="hero__badge">😂 100% humor</span>
          <span className="hero__badge">📺 Puro chiste chileno</span>
          <span className="hero__badge">▶ Videos embebidos</span>
        </div>
      </div>
    </header>
  )
}
