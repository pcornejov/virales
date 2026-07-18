import data from './data/episodios.json'
import TvHero from './components/TvHero.jsx'
import Personaje from './components/Personaje.jsx'
import EpisodeGrid from './components/EpisodeGrid.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="app">
      <TvHero />
      <main>
        <Personaje historia={data.historia} frases={data.frases} />
        <EpisodeGrid episodios={data.episodios} />
      </main>
      <Footer />
    </div>
  )
}
