import { SiBlender, SiFigma, SiUnity } from 'react-icons/si'
import { TbGridDots } from 'react-icons/tb'

export const gameArt = {
  eyebrow: '02 // Karya & Eksplorasi Game Art',
  title: 'Dunia Visual 2D Pixel Art & Desain Game.',
  description:
    'Eksplorasi visual interaktif yang mencakup rancangan karakter pixel art frame-by-frame, modular environment tileset, antarmuka UI game tematik, dan integrasi aset ke dalam engine game.',
  toolsLabel: 'Peralatan Utama Pembuatan Game Art',
}

export const gameTools = [
  {
    name: 'Aseprite',
    usage: 'Pixel Art & Animasi',
    icon: TbGridDots,
    color: '#dc2626',
    background: '#fef2f2',
  },
  {
    name: 'Unity',
    usage: 'Game Engine 2D/3D',
    icon: SiUnity,
    color: '#18181b',
    background: '#f4f4f5',
  },
  {
    name: 'Blender',
    usage: 'Model & Render 3D',
    icon: SiBlender,
    color: '#ea580c',
    background: '#fff7ed',
  },
  {
    name: 'Figma',
    usage: 'UI Game & Wireframe',
    icon: SiFigma,
    color: '#9333ea',
    background: '#faf5ff',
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
