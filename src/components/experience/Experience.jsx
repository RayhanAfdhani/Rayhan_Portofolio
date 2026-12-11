import { TbPhoto } from 'react-icons/tb'
import { experiences, experienceSection } from '../../data/experience'
import Reveal from '../common/Reveal'
import SectionHeader from '../common/SectionHeader'
import './Experience.css'

function ExperienceCard({ organization, role, period, photo, photoPosition, index }) {
  return (
    <Reveal as="li" className="exp-card" delay={index * 140}>
      <div className="exp-card__media">
        {photo ? (
          <img
            src={photo}
            alt={`Dokumentasi kegiatan di ${organization}`}
            style={{ objectPosition: photoPosition }}
            loading="lazy"
          />
        ) : (
          <div className="exp-card__placeholder">
            <TbPhoto aria-hidden="true" />
            <span>Foto kegiatan</span>
          </div>
        )}
        <span className="exp-card__index" aria-hidden="true">
          0{index + 1}
        </span>
      </div>
      <div className="exp-card__body">
        <p className="exp-card__period">{period}</p>
        <h3 className="exp-card__organization">{organization}</h3>
        <p className="exp-card__role">{role}</p>
      </div>
    </Reveal>
  )
}

function Experience() {
  return (
    <section id="pengalaman" className="section experience" aria-labelledby="pengalaman-judul">
      <div className="container">
        <Reveal>
          <SectionHeader
            id="pengalaman-judul"
            number={experienceSection.number}
            label={experienceSection.label}
            title={experienceSection.title}
            description={experienceSection.description}
          />
        </Reveal>

        <ul className="experience__list">
          {experiences.map((item, index) => (
            <ExperienceCard key={item.organization} index={index} {...item} />
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Experience
