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

function ProfileCard() {
  return (
    <div className="profile-card">
      <figure className="profile-card__frame">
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
          <span className="profile-card__badge">
            <span className="profile-card__badge-dot" aria-hidden="true" />
            {profile.photoBadge}
          </span>
        </div>

        <div className="profile-card__meta">
          <span className="profile-card__figure">{profile.figureLabel}</span>
          <span className="profile-card__coords">{profile.coordinates}</span>
        </div>

        <figcaption className="profile-card__caption">
          <strong>{profile.name}</strong>
          <span>{profile.role}</span>
        </figcaption>
      </figure>
    </div>
  )
}

export default ProfileCard
