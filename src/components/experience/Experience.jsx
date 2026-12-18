import { useRef } from 'react'
import { TbPhoto } from 'react-icons/tb'
import {
  committees,
  committeeSection,
  experiences,
  experienceSection,
  mcEvents,
  mcSection,
  awards,
  awardsSection,
} from '../../data/experience'
import useAutoScroll from '../../hooks/useAutoScroll'
import Reveal from '../common/Reveal'
import SectionHeader from '../common/SectionHeader'
import './Experience.css'

function ExperienceCard({
  organization,
  role,
  period,
  photo,
  photoPosition,
  number,
  placeholderLabel = 'Foto kegiatan',
}) {
  return (
    <li className="exp-card">
      <div className="exp-card__media">
        {photo ? (
          <img
            src={photo}
            alt={`Dokumentasi kegiatan di ${organization}`}
            style={{ objectPosition: photoPosition }}
            loading="lazy"
            draggable="false"
          />
        ) : (
          <div className="exp-card__placeholder">
            <TbPhoto aria-hidden="true" />
            <span>{placeholderLabel}</span>
          </div>
        )}
        <span className="exp-card__index" aria-hidden="true">
          {number}
        </span>
      </div>
      <div className="exp-card__body">
        <p className="exp-card__period">{period}</p>
        <h3 className="exp-card__organization">{organization}</h3>
        <p className="exp-card__role">{role}</p>
      </div>
    </li>
  )
}

// Blok kartu statis (kepanitiaan, MC): judul kecil + grid kartu
function CardGroup({ section, items, listLabel }) {
  return (
    <div className="container exp-committee">
      <Reveal className="exp-committee__header">
        <p className="exp-committee__label">{section.label}</p>
        <h3 className="exp-committee__title">{section.title}</h3>
        <p className="exp-committee__description">{section.description}</p>
      </Reveal>
      <ul className="exp-committee__grid" aria-label={listLabel}>
        {items.map((item, index) => (
          <Reveal as="li" key={index} delay={index * 100} className="exp-committee__item">
            <ul className="exp-committee__single">
              <ExperienceCard number={String(index + 1).padStart(2, '0')} {...item} />
            </ul>
          </Reveal>
        ))}
      </ul>
    </div>
  )
}

// Tiga salinan daftar: yang tengah ditampilkan, dua lainnya untuk putaran tanpa ujung
const copies = [0, 1, 2]

function Experience() {
  const viewportRef = useRef(null)
  useAutoScroll(viewportRef)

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
      </div>

      <Reveal className="exp-marquee">
        {/* Bisa digeser pengunjung; bergulir sendiri saat dibiarkan (lihat useAutoScroll) */}
        <div ref={viewportRef} className="exp-marquee__viewport">
          <div className="exp-marquee__track">
            {copies.map((copy) => {
              const isMain = copy === 1
              return (
                <ul
                  key={copy}
                  className={`exp-marquee__set${isMain ? '' : ' exp-marquee__set--copy'}`}
                  aria-label={isMain ? 'Daftar pengalaman organisasi' : undefined}
                  aria-hidden={isMain ? undefined : 'true'}
                >
                  {experiences.map((item, index) => (
                    <ExperienceCard
                      key={item.organization}
                      number={String(index + 1).padStart(2, '0')}
                      {...item}
                    />
                  ))}
                </ul>
              )
            })}
          </div>
        </div>
      </Reveal>

      <CardGroup section={committeeSection} items={committees} listLabel="Daftar pengalaman kepanitiaan" />
      <CardGroup section={awardsSection} items={awards} listLabel="Daftar sertifikasi dan penghargaan" />
      <CardGroup section={mcSection} items={mcEvents} listLabel="Daftar pengalaman menjadi MC" />
    </section>
  )
}

export default Experience
