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
          El ranking definitivo de los videos que marcaron a todo un pais.
          Del <em>Pelo Pantene</em> a los memes de hoy — {total} clasicos
          rankeados por visitas e impacto cultural. 🇨🇱
        </p>
        <div className="hero__badges">
          <span className="hero__badge">📺 100% chileno</span>
          <span className="hero__badge">🔥 Impacto real</span>
          <span className="hero__badge">▶ Videos embebidos</span>
        </div>
      </div>
    </header>
  )
}
