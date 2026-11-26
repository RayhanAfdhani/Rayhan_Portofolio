import {
  SiCplusplus,
  SiCss,
  SiFlutter,
  SiGithub,
  SiHtml5,
  SiInstagram,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTypescript,
} from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa6'
import { TbBrandCSharp } from 'react-icons/tb'

export const profile = {
  name: 'M. Rayhan Ramadhan Afdhani',
  // Judul hero dipecah per baris; accentLine tampil merah.
  titleLines: ['M. Rayhan', 'Ramadhan'],
  accentLine: 'Afdhani.',
  role: 'Fullstack Engineer & Game Artist',
  badge: 'Portofolio // 2026 • Terbuka untuk Kolaborasi',
  education: 'S1 Rekayasa Perangkat Lunak — Telkom University',
  summary:
    'M. Rayhan Ramadhan Afdhani adalah seorang programmer fullstack sekaligus game artist (2D pixel art & aset game visual interaktif) berbasis di Bandung / Pekanbaru yang menggabungkan ketelitian rekayasa kode dengan estetika visual pixel yang ekspresif.',

  // File ada di folder public/. photoPosition mengatur bagian foto yang tampil.
  photo: '/foto-profil.jpg',
  photoPosition: 'center 62%',
  photoBadge: 'Telkom Univ • 2026',
  figureLabel: 'Fig. 01 // Arsip Resmi',
  coordinates: "06°58'S 107°37'E",

  cvUrl: '/CV-M-Rayhan-Ramadhan-Afdhani.pdf',
}

export const navLinks = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Karya Game', href: '#karya' },
  { label: 'Pengalaman', href: '#pengalaman' },
  { label: 'Pendidikan', href: '#pendidikan' },
  { label: 'Kontak', href: '#kontak' },
]

export const techGroups = [
  {
    title: 'Teknologi Frontend & Mobile',
    dot: 'primary',
    items: [
      { name: 'HTML', icon: SiHtml5, color: '#e34f26' },
      { name: 'CSS', icon: SiCss, color: '#1572b6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#e8a800' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178c6' },
      { name: 'React', icon: SiReact, color: '#0891b2' },
      { name: 'Flutter', icon: SiFlutter, color: '#02569b' },
    ],
  },
  {
    title: 'Backend, Sistem & Basis Data',
    dot: 'dark',
    items: [
      { name: 'Laravel', icon: SiLaravel, color: '#ff2d20' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
      { name: 'C++', icon: SiCplusplus, color: '#00599c' },
      { name: 'C#', icon: TbBrandCSharp, color: '#7b2d8e' },
      { name: 'Python', icon: SiPython, color: '#3776ab' },
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169e1' },
      { name: 'MySQL', icon: SiMysql, color: '#00618a' },
    ],
  },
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
