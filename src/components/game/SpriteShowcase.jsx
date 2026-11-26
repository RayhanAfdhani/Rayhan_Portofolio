import { TbPhoto } from 'react-icons/tb'
import { spriteDoc } from '../../data/gameArt'

function SpriteShowcase() {
  const { image, alt, figureLabel, caption, pixelated } = spriteDoc

  return (
    <figure className="sprite">
      <div className="sprite__media">
        {image ? (
          <img
            className={pixelated ? 'sprite__image is-pixelated' : 'sprite__image'}
            src={image}
            alt={alt}
            loading="lazy"
          />
        ) : (
          <div className="sprite__placeholder">
            <TbPhoto aria-hidden="true" />
            <span>Foto dokumentasi aset sprite</span>
          </div>
        )}
      </div>
      <figcaption className="sprite__caption">
        <span className="sprite__figure">{figureLabel}</span>
        <span>{caption}</span>
      </figcaption>
    </figure>
  )
}

export default SpriteShowcase
