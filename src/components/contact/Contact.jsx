import { useState } from 'react'
import { TbCheck, TbCopy, TbMail, TbMapPin } from 'react-icons/tb'
import { contact } from '../../data/contact'
import { profile, socialLinks } from '../../data/profile'
import Reveal from '../common/Reveal'
import './Contact.css'

function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard tidak tersedia: pengguna tetap bisa memakai tombol kirim email.
    }
  }

  return (
    <section id="kontak" className="section contact" aria-labelledby="kontak-judul">
      <div className="contact__pixels" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>

      <Reveal className="container contact__inner">
        <p className="contact__meta">
          <span className="contact__number">{contact.number}</span>
          <span className="contact__rule" aria-hidden="true" />
          {contact.label}
        </p>
        <h2 id="kontak-judul" className="contact__title">
          {contact.titleLead} <em>{contact.titleAccent}</em> {contact.titleTail}
        </h2>
        <p className="contact__description">{contact.description}</p>

        <div className="contact__actions">
          <a className="btn btn-light" href={`mailto:${contact.email}`}>
            <TbMail aria-hidden="true" /> Kirim Email
          </a>
          <button type="button" className="btn btn-outline-light" onClick={copyEmail}>
            {copied ? <TbCheck aria-hidden="true" /> : <TbCopy aria-hidden="true" />}
            {copied ? 'Tersalin!' : contact.email}
          </button>
        </div>
        <p className="sr-only" role="status">
          {copied ? 'Email berhasil disalin' : ''}
        </p>

        <ul className="contact__social">
          {socialLinks
            .filter((link) => link.url)
            .map(({ platform, label, icon: Icon, url }) => (
              <li key={platform}>
                <a
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${platform}: ${label}`}
                >
                  <Icon aria-hidden="true" />
                  {platform}
                </a>
              </li>
            ))}
        </ul>

        <p className="contact__location">
          <TbMapPin aria-hidden="true" /> {contact.location} · {profile.name}
        </p>
      </Reveal>
    </section>
  )
}

export default Contact
