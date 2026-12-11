import { SiBlender, SiFigma, SiUnity } from 'react-icons/si'
import { TbGridDots } from 'react-icons/tb'

export const gameArt = {
  number: '02',
  label: 'Karya & Eksplorasi Game Art',
  title: 'Dunia Visual 2D Pixel Art & Desain Game.',
  description:
    'Eksplorasi visual interaktif yang mencakup rancangan karakter pixel art frame-by-frame, modular environment tileset, antarmuka UI game tematik, dan integrasi aset ke dalam engine game.',
  toolsLabel: 'Peralatan Utama Pembuatan Game Art',
}

// Warna dipilih agar terbaca di mode terang maupun gelap.
// Latar ikon dibuat otomatis dari warna ini (lihat GameWorks.css).
export const gameTools = [
  {
    name: 'Aseprite',
    usage: 'Pixel Art & Animasi',
    icon: TbGridDots,
    color: '#cf5a45',
  },
  {
    name: 'Unity',
    usage: 'Game Engine 2D/3D',
    icon: SiUnity,
    color: 'var(--color-ink)',
  },
  {
    name: 'Blender',
    usage: 'Model & Render 3D',
    icon: SiBlender,
    color: '#d27a3a',
  },
  {
    name: 'Figma',
    usage: 'UI Game & Wireframe',
    icon: SiFigma,
    color: '#9b74b5',
  },
]

export const spriteDoc = {
  // File ada di folder public/. Isi null untuk menampilkan placeholder.
  image: '/poster-glitch-existence.jpg',
  alt: 'Poster game Glitch//Existence, 2D pixel horror platformer karya Kelompok Maackia',
  figureLabel: 'Fig. 02 // Poster Game',
  caption: 'Glitch//Existence — Game Artist',
  // Ubah ke true hanya untuk file pixel art asli berukuran kecil.
  pixelated: false,
}
