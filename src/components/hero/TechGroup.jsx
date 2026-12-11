function TechGroup({ title, dot, items }) {
  return (
    <div className="tech">
      <h2 className="tech__title">
        <span className={`tech__dot tech__dot--${dot}`} aria-hidden="true" />
        {title}
      </h2>
      <ul className="chip-list">
        {items.map(({ name, icon: Icon, color }) => (
          <li key={name} className="chip" style={{ '--brand': color }}>
            <Icon aria-hidden="true" />
            {name}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TechGroup
