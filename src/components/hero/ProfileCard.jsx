import { useRef } from 'react'
import { profile } from '../../data/profile'
import './ProfileCard.css'

function PhotoPlaceholder() {
  return (
    <svg
      className="profile-card__placeholder"
      viewBox="0 0 296 370"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Tempat foto profil"
    >
      <circle cx="209" cy="148" r="22" />
      <path d="M74 259 L111 161 L150 216 L172 191 L221 259 Z" />
    </svg>
  )
}

// Lencana bulat dengan teks yang berputar pelan
function SpinBadge() {
  return (
    <div className="spin-badge" aria-hidden="true">
      <svg className="spin-badge__ring" viewBox="0 0 120 120">
        <defs>
          <path id="spin-circle" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
        </defs>
        <text>
          <textPath href="#spin-circle" textLength="278" lengthAdjust="spacing">
            GAME ARTIST • FULLSTACK • PIXEL ART •{' '}
          </textPath>
        </text>
      </svg>
      <span className="spin-badge__core" />
    </div>
  )
}

function ProfileCard() {
  const frameRef = useRef(null)

  // Kartu miring halus mengikuti kursor (hanya mouse, bukan layar sentuh)
  const handlePointerMove = (event) => {
    const frame = frameRef.current
    if (!frame || event.pointerType !== 'mouse') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const rect = frame.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    frame.style.transform = `perspective(900px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`
  }

  const handlePointerLeave = () => {
    if (frameRef.current) frameRef.current.style.transform = ''
  }

  return (
    <div
      className="profile-card"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <figure ref={frameRef} className="profile-card__frame">
        <div className="profile-card__media">
          {profile.photo ? (
            <img
              src={profile.photo}
              alt={`Foto ${profile.name}`}
              style={{ objectPosition: profile.photoPosition }}
            />
          ) : (
            <PhotoPlaceholder />
          )}
        </div>

        <figcaption className="profile-card__caption">
          <strong>{profile.name}</strong>
          <span>{profile.role}</span>
        </figcaption>
      </figure>
      <SpinBadge />
    </div>
  )
}

export default ProfileCard
