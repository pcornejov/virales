import { useEffect, useState } from 'react'

const DIAS = ['DOM', 'LUN', 'MAR', 'MIÉ', 'JUE', 'VIE', 'SÁB']

function horaTV() {
  const d = new Date()
  const hh = String(d.getHours()).padStart(2, '0')
  const mm = String(d.getMinutes()).padStart(2, '0')
  return `${DIAS[d.getDay()]} ${hh}:${mm}`
}

export default function TvHero() {
  const [hora, setHora] = useState(horaTV)

  useEffect(() => {
    const t = setInterval(() => setHora(horaTV()), 30000)
    return () => clearInterval(t)
  }, [])

  return (
    <header className="tvhero">
      <div className="container">
        <div className="tvhero__tv crt-frame">
          <div className="crt-frame__screen tvhero__screen">
            <div className="static-overlay static-overlay--strong" aria-hidden="true"></div>

            <p className="tvhero__vhs">
              <span className="tvhero__rec">● REC</span>
              <span className="tvhero__live">EN VIVO</span>
              <time className="tvhero__clock">{hora}</time>
            </p>

            <h1 className="tvhero__title">PICHULONCO</h1>
            <p className="tvhero__plate">Tributo no autorizado · GrupoLocal · 2008</p>
          </div>

          <div className="crt-frame__panel" aria-hidden="true">
            <span className="crt-frame__knob"></span>
            <span className="crt-frame__knob crt-frame__knob--small"></span>
            <span className="crt-frame__speaker"></span>
            <span className="crt-frame__brand">Nipongo 21"</span>
            <span className="crt-frame__led"></span>
          </div>
        </div>
      </div>

      <div className="smpte-bars tvhero__bars" aria-hidden="true"></div>
    </header>
  )
}
