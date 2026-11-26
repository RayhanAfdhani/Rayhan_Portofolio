import { TbPhoto } from 'react-icons/tb'
import { experiences, experienceSection } from '../../data/experience'
import './Experience.css'

function ExperienceCard({ organization, role, period, photo, photoPosition }) {
  return (
    <li className="exp-card">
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
      </div>
      <div className="exp-card__body">
        <p className="exp-card__period">{period}</p>
        <h3 className="exp-card__organization">{organization}</h3>
        <p className="exp-card__role">{role}</p>
      </div>
    </li>
  )
}

function Experience() {
  return (
    <section id="pengalaman" className="experience" aria-labelledby="pengalaman-judul">
      <div className="container">
        <p className="experience__eyebrow">
          <span className="experience__dot" aria-hidden="true" />
          {experienceSection.eyebrow}
        </p>
        <h2 id="pengalaman-judul" className="experience__title">
          {experienceSection.title}
        </h2>
        <p className="experience__description">{experienceSection.description}</p>

        <ul className="experience__list">
          {experiences.map((item) => (
            <ExperienceCard key={item.organization} {...item} />
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Experience
