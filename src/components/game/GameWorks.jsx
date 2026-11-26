import { gameArt, gameTools } from '../../data/gameArt'
import SpriteShowcase from './SpriteShowcase'
import './GameWorks.css'

function GameWorks() {
  return (
    <section id="karya" className="works" aria-labelledby="karya-judul">
      <div className="container">
        <p className="works__eyebrow">
          <span className="works__dot" aria-hidden="true" />
          {gameArt.eyebrow}
        </p>
        <h2 id="karya-judul" className="works__title">
          {gameArt.title}
        </h2>
        <p className="works__description">{gameArt.description}</p>

        <h3 className="works__tools-label">{gameArt.toolsLabel}</h3>
        <ul className="works__tools">
          {gameTools.map(({ name, usage, icon: Icon, color, background }) => (
            <li key={name} className="tool-card">
              <span className="tool-card__icon" style={{ color, background }}>
                <Icon aria-hidden="true" />
              </span>
              <span className="tool-card__text">
                <strong>{name}</strong>
                <span>{usage}</span>
              </span>
            </li>
          ))}
        </ul>

        <SpriteShowcase />
      </div>
    </section>
  )
}

export default GameWorks
