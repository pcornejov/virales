export default function Personaje({ historia, frases }) {
  return (
    <section className="personaje" id="personaje">
      <div className="container">
        <header className="personaje__header">
          <span className="personaje__tag">Ahora</span>
          <h2 className="personaje__title">¿Quién es Pichulonco?</h2>
        </header>

        <div className="personaje__body">
          {historia.map((parrafo, i) => (
            <p
              className="personaje__text"
              key={i}
              dangerouslySetInnerHTML={{ __html: parrafo }}
            />
          ))}
        </div>

        <div className="personaje__prompter">
          <h3 className="personaje__prompter-title">Frases típicas</h3>
          <ul className="personaje__frases">
            {frases.map((frase) => (
              <li className="personaje__frase" key={frase}>
                “{frase}”
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
