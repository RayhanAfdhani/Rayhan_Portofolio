import Experience from './components/experience/Experience'
import GameWorks from './components/game/GameWorks'
import Hero from './components/hero/Hero'
import Navbar from './components/layout/Navbar'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <GameWorks />
        <Experience />
      </main>
    </>
  )
}

export default App
