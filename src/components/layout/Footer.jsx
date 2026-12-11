import { TbArrowUp } from 'react-icons/tb'
import { profile } from '../../data/profile'
import './Footer.css'

const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          © {currentYear} {profile.name}.
        </p>
        <p className="footer__stack">Dibuat dengan React + Vite</p>
        <a href="#beranda" className="footer__top">
          Kembali ke atas <TbArrowUp aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}

export default Footer
