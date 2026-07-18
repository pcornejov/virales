import { useMemo, useState } from 'react'
import virales from './data/virales.json'
import Hero from './components/Hero.jsx'
import Controls from './components/Controls.jsx'
import RankingList from './components/RankingList.jsx'
import Footer from './components/Footer.jsx'

// Combined score: 60% normalized views + 40% cultural impact.
// This is what drives the default "ranking" order.
function computeScores(items) {
  const maxViews = Math.max(...items.map((v) => v.visitas))
  return items.map((v) => {
    const viewsNorm = maxViews > 0 ? (v.visitas / maxViews) * 100 : 0
    const score = Math.round(viewsNorm * 0.6 + v.impacto * 0.4)
    return { ...v, score }
  })
}

const SORTS = {
  ranking: (a, b) => b.score - a.score,
  visitas: (a, b) => b.visitas - a.visitas,
  impacto: (a, b) => b.impacto - a.impacto,
  anio: (a, b) => b.anio - a.anio,
}

export default function App() {
  const [sort, setSort] = useState('ranking')
  const [categoria, setCategoria] = useState('Todas')

  const scored = useMemo(() => computeScores(virales), [])

  const categorias = useMemo(() => {
    const set = new Set(scored.map((v) => v.categoria))
    return ['Todas', ...Array.from(set).sort()]
  }, [scored])

  const visibles = useMemo(() => {
    const filtered =
      categoria === 'Todas'
        ? scored
        : scored.filter((v) => v.categoria === categoria)
    return [...filtered].sort(SORTS[sort])
  }, [scored, sort, categoria])

  return (
    <div className="app">
      <Hero total={scored.length} />
      <main className="container">
        <Controls
          sort={sort}
          onSort={setSort}
          categoria={categoria}
          categorias={categorias}
          onCategoria={setCategoria}
          count={visibles.length}
        />
        <RankingList items={visibles} sort={sort} />
      </main>
      <Footer />
    </div>
  )
}
