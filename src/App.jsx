import Marquee from './components/common/Marquee'
import Contact from './components/contact/Contact'
import Education from './components/education/Education'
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
        <Marquee />
        <GameWorks />
        <Experience />
        <Education />
        <Contact />
      </main>
    </>
  )
}

export default App
