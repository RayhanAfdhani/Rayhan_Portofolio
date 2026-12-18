import {
  TbClock,
  TbCode,
  TbDeviceGamepad2,
  TbMessages,
  TbMovie,
  TbPalette,
  TbPuzzle,
  TbSparkles,
  TbUsers,
} from 'react-icons/tb'

export const educationSection = {
  number: '04',
  label: 'Pendidikan & Keahlian',
  title: 'Dari Bangku SMK ke Dunia Digital.',
  description:
    'Perjalanan belajar saya di bidang Rekayasa Perangkat Lunak, dari SMK hingga perguruan tinggi, beserta keahlian yang saya bawa.',
}

export const educationTimeline = [
  {
    school: 'Telkom University',
    program: 'S1 Rekayasa Perangkat Lunak',
    place: 'Bandung',
    period: '2024 - Sekarang',
    current: true,
  },
  {
    school: 'SMKN 2 Pekanbaru',
    program: 'Rekayasa Perangkat Lunak',
    place: 'Pekanbaru',
    period: '2021 - 2024',
    current: false,
  },
]

export const hardSkills = [
  { name: 'Game Design', icon: TbDeviceGamepad2 },
  { name: 'Game Programming', icon: TbCode },
  { name: 'Video Editing', icon: TbMovie },
  { name: 'Content Creation', icon: TbSparkles },
  { name: 'Visual Art', icon: TbPalette },
]

export const softSkills = [
  { name: 'Time Management', icon: TbClock },
  { name: 'Teamwork', icon: TbUsers },
  { name: 'Communication', icon: TbMessages },
  { name: 'Problem Solving', icon: TbPuzzle },
]
