import './SectionHeader.css'

// Judul section yang seragam di seluruh halaman agar tata letak konsisten.
function SectionHeader({ id, number, label, title, description, tone = 'light' }) {
  return (
    <header className={`section-header${tone === 'dark' ? ' is-dark' : ''}`}>
      <p className="section-header__meta">
        <span className="section-header__number">{number}</span>
        <span className="section-header__rule" aria-hidden="true" />
        <span className="section-header__label">{label}</span>
      </p>
      <h2 id={id} className="section-header__title">
        {title}
      </h2>
      {description && <p className="section-header__description">{description}</p>}
    </header>
  )
}

export default SectionHeader
