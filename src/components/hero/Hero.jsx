import { FaArrowRight, FaGraduationCap, FaRegFileLines } from 'react-icons/fa6'
import { profile, socialLinks, techGroups } from '../../data/profile'
import ProfileCard from './ProfileCard'
import SocialLinks from './SocialLinks'
import TechGroup from './TechGroup'
import './Hero.css'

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
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            {profile.badge}
          </p>

          <h1 className="hero__title">
            {profile.titleLines.map((line) => (
              <span key={line}>{line} </span>
            ))}
            <span className="hero__title-accent">{profile.accentLine}</span>
          </h1>

          <p className="hero__education">
            <FaGraduationCap aria-hidden="true" />
            {profile.education}
          </p>

          <p className="hero__summary">{profile.summary}</p>

          <div className="hero__tech">
            {techGroups.map((group) => (
              <TechGroup key={group.title} {...group} />
            ))}
          </div>

          <div className="hero__actions">
            <a className="btn btn-primary" href="#karya">
              Lihat Karya <FaArrowRight aria-hidden="true" />
            </a>
            <CvButton url={profile.cvUrl} />
          </div>

          <SocialLinks links={socialLinks} />
        </div>

        <div className="hero__visual">
          <ProfileCard />
        </div>
      </div>
    </section>
  )
}

export default Hero
