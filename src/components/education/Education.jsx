import { TbMapPin } from 'react-icons/tb'
import {
  educationSection,
  educationTimeline,
  hardSkills,
  softSkills,
} from '../../data/education'
import Reveal from '../common/Reveal'
import SectionHeader from '../common/SectionHeader'
import './Education.css'

function SkillList({ title, items, variant }) {
  return (
    <div className="skills__group">
      <h3 className="skills__title">{title}</h3>
      <ul className={`skills__list skills__list--${variant}`}>
        {items.map(({ name, icon: Icon }, index) => (
          <Reveal as="li" key={name} className="skill" delay={index * 70}>
            <Icon aria-hidden="true" />
            {name}
          </Reveal>
        ))}
      </ul>
    </div>
  )
}

function Education() {
  return (
    <section
      id="pendidikan"
      className="section education"
      aria-labelledby="pendidikan-judul"
    >
      <div className="container">
        <Reveal>
          <SectionHeader
            id="pendidikan-judul"
            number={educationSection.number}
            label={educationSection.label}
            title={educationSection.title}
            description={educationSection.description}
            tone="dark"
          />
        </Reveal>

        <div className="education__grid">
          <Reveal as="ol" className="timeline" aria-label="Riwayat pendidikan">
            {educationTimeline.map((item) => (
              <li
                key={item.school}
                className={`timeline__item${item.current ? ' is-current' : ''}`}
              >
                <span className="timeline__node" aria-hidden="true" />
                <p className="timeline__period">
                  {item.period}
                  {item.current && <span className="timeline__badge">Aktif</span>}
                </p>
                <h3 className="timeline__school">{item.school}</h3>
                <p className="timeline__program">{item.program}</p>
                <p className="timeline__place">
                  <TbMapPin aria-hidden="true" /> {item.place}
                </p>
              </li>
            ))}
          </Reveal>

          <div className="skills">
            <SkillList title="Hard Skills" items={hardSkills} variant="hard" />
            <SkillList title="Soft Skills" items={softSkills} variant="soft" />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education
