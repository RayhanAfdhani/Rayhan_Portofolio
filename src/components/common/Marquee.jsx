import './Marquee.css'

const words = [
  'Game Artist',
  'Fullstack Developer',
  '2D Pixel Art',
  'Game Design',
  'Content Creator',
  'Rekayasa Perangkat Lunak',
]

// Pita merah berjalan sebagai pemisah antar-section.
function Marquee() {
  // Daftar digandakan agar animasi bisa berulang tanpa celah.
  const loop = [...words, ...words]

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {loop.map((word, index) => (
          <span key={`${word}-${index}`} className="marquee__item">
            {word}
            <i className="marquee__sep" />
          </span>
        ))}
      </div>
    </div>
  )
}

export default Marquee
