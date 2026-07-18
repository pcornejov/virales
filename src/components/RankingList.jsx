import ViralCard from './ViralCard.jsx'

export default function RankingList({ items, sort }) {
  if (items.length === 0) {
    return (
      <p className="ranking__empty">
        No hay virales en esta categoria... raro. 🤔
      </p>
    )
  }

  return (
    <ol className="ranking">
      {items.map((item, i) => (
        <ViralCard key={item.id} item={item} posicion={i + 1} sort={sort} />
      ))}
    </ol>
  )
}
