const SORT_OPTIONS = [
  { key: 'ranking', label: '🏆 Ranking' },
  { key: 'visitas', label: '👁 Visitas' },
  { key: 'impacto', label: '💥 Impacto' },
  { key: 'anio', label: '📅 Año' },
]

export default function Controls({
  sort,
  onSort,
  categoria,
  categorias,
  onCategoria,
  count,
}) {
  return (
    <section className="controls" aria-label="Controles de orden y filtro">
      <div className="controls__group">
        <span className="controls__label">Ordenar por</span>
        <div className="controls__sorts" role="tablist">
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.key}
              type="button"
              role="tab"
              aria-selected={sort === opt.key}
              className={
                'chip' + (sort === opt.key ? ' chip--active' : '')
              }
              onClick={() => onSort(opt.key)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="controls__group">
        <label className="controls__label" htmlFor="cat">
          Categoria
        </label>
        <select
          id="cat"
          className="controls__select"
          value={categoria}
          onChange={(e) => onCategoria(e.target.value)}
        >
          {categorias.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        <span className="controls__count">{count} virales</span>
      </div>
    </section>
  )
}
