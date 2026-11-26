function SocialLinks({ links }) {
  return (
    <div className="social">
      <h2 className="social__title">Temukan saya di</h2>
      <ul className="chip-list">
        {links.map(({ platform, label, icon: Icon, url }) => (
          <li key={platform}>
            {/* Tanpa url, elemen <a> tidak bisa diklik (placeholder). */}
            <a
              className="chip chip--social"
              href={url ?? undefined}
              target="_blank"
              rel="noreferrer"
              title={platform}
              aria-label={`${platform}: ${label}`}
            >
              <Icon aria-hidden="true" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default SocialLinks
