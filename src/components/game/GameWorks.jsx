import { gameArt, gameTools } from '../../data/gameArt'
import Reveal from '../common/Reveal'
import SectionHeader from '../common/SectionHeader'
import SpriteShowcase from './SpriteShowcase'
import './GameWorks.css'

function GameWorks() {
  return (
    <section id="karya" className="section works" aria-labelledby="karya-judul">
      <Reveal className="container works__grid">
        <div className="works__intro">
          <SectionHeader
            id="karya-judul"
            number={gameArt.number}
            label={gameArt.label}
            title={gameArt.title}
            description={gameArt.description}
          />

          <h3 className="works__tools-label">{gameArt.toolsLabel}</h3>
          <ul className="works__tools">
            {gameTools.map(({ name, usage, icon: Icon, color }) => (
              <li key={name} className="tool-card">
                <span className="tool-card__icon" style={{ '--tool': color }}>
                  <Icon aria-hidden="true" />
                </span>
                <span className="tool-card__text">
                  <strong>{name}</strong>
                  <span>{usage}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <SpriteShowcase />
      </Reveal>
    </section>
  )
}

export default GameWorks
