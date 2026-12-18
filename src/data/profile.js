import { SiGithub, SiInstagram } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa6'

export const profile = {
  name: 'M. Rayhan Ramadhan Afdhani',
  // Judul hero dipecah per baris; accentLine tampil merah.
  titleLines: ['M. Rayhan', 'Ramadhan'],
  accentLine: 'Afdhani.',
  education: 'S1 Rekayasa Perangkat Lunak — Telkom University',
  summary:
    'Mahasiswa S1 Rekayasa Perangkat Lunak Telkom University dengan fokus pada pengembangan game, desain game, pembuatan aset visual, konten digital, manajemen media sosial, editing video. Berpengalaman memimpin komunikasi serta manajemen media organisasi kampus dan terbiasa berkolaborasi lintas tim.',

  // File ada di folder public/. photoPosition mengatur bagian foto yang tampil.
  photo: '/foto-profil.jpg',
  photoPosition: 'center 62%',

  cvUrl: '/CV-M-Rayhan-Ramadhan-Afdhani.pdf',
}

export const navLinks = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Karya Game', href: '#karya' },
  { label: 'Pengalaman', href: '#pengalaman' },
  { label: 'Pendidikan', href: '#pendidikan' },
  { label: 'Kontak', href: '#kontak' },
]

export const socialLinks = [
  {
    platform: 'GitHub',
    label: 'RayhanAfdhani',
    icon: SiGithub,
    url: 'https://github.com/RayhanAfdhani',
  },
  {
    platform: 'Instagram',
    label: 'rynh_rmdh',
    icon: SiInstagram,
    url: 'https://www.instagram.com/rynh_rmdh/',
  },
  {
    platform: 'LinkedIn',
    label: 'Rayhan Ramadhan',
    icon: FaLinkedin,
    url: 'https://www.linkedin.com/in/rayhan-ramadhan-6a5162331/',
  },
]
