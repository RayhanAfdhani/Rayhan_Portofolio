import { FaArrowRight, FaGraduationCap, FaRegFileLines } from 'react-icons/fa6'
import { profile, socialLinks, techGroups } from '../../data/profile'
import ProfileCard from './ProfileCard'
import SocialLinks from './SocialLinks'
import TechGroup from './TechGroup'
import './Hero.css'

// Balok pixel dekoratif yang melayang pelan di latar
const pixels = [
  { size: 22, top: '14%', left: '47%', tone: 'accent', delay: '0s' },
  { size: 12, top: '30%', left: '53%', tone: 'sage', delay: '1.2s' },
  { size: 16, top: '64%', left: '44%', tone: 'line', delay: '0.6s' },
  { size: 10, top: '82%', left: '58%', tone: 'accent', delay: '2s' },
  { size: 26, top: '8%', left: '90%', tone: 'sage', delay: '1.6s' },
]

function CvButton({ url }) {
  const content = (
    <>
      <FaRegFileLines aria-hidden="true" /> Unduh CV
    </>
  )

  if (!url) {
    return (
      <button type="button" className="btn btn-secondary" title="CV belum tersedia">
        {content}
      </button>
    )
  }

  return (
    <a className="btn btn-secondary" href={url} download>
      {content}
    </a>
  )
}

function Hero() {
  return (
    <section id="beranda" className="hero">
      <div className="hero__pixels" aria-hidden="true">
        {pixels.map(({ size, top, left, tone, delay }) => (
          <span
            key={`${top}-${left}`}
            className={`hero__pixel hero__pixel--${tone}`}
            style={{ width: size, height: size, top, left, animationDelay: delay }}
          />
        ))}
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__badge anim-rise" style={{ '--d': '0.05s' }}>
            <span className="hero__badge-dot" aria-hidden="true" />
            {profile.badge}
          </p>

          <h1 className="hero__title">
            {profile.titleLines.map((line, index) => (
              <span
                key={line}
                className="hero__line anim-rise"
                style={{ '--d': `${0.15 + index * 0.1}s` }}
              >
                {line}
              </span>
            ))}
            <span
              className="hero__line hero__title-accent anim-rise"
              style={{ '--d': '0.35s' }}
            >
              {profile.accentLine}
            </span>
          </h1>

          <p className="hero__education anim-rise" style={{ '--d': '0.5s' }}>
            <FaGraduationCap aria-hidden="true" />
            {profile.education}
          </p>

          <p className="hero__summary anim-rise" style={{ '--d': '0.6s' }}>
            {profile.summary}
          </p>

          <div className="hero__tech anim-rise" style={{ '--d': '0.7s' }}>
            {techGroups.map((group) => (
              <TechGroup key={group.title} {...group} />
            ))}
          </div>

          <div className="hero__actions anim-rise" style={{ '--d': '0.8s' }}>
            <a className="btn btn-primary" href="#karya">
              Lihat Karya <FaArrowRight className="btn__arrow" aria-hidden="true" />
            </a>
            <CvButton url={profile.cvUrl} />
          </div>

          <div className="anim-rise" style={{ '--d': '0.9s' }}>
            <SocialLinks links={socialLinks} />
          </div>
        </div>

        <div className="hero__visual anim-rise" style={{ '--d': '0.4s' }}>
          <ProfileCard />
        </div>
      </div>
    </section>
  )
}

export default Hero
