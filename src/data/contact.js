const whatsapp = {
  // Format internasional tanpa "+" atau "0" di depan: 0823... menjadi 62823...
  number: '6282372388660',
  message: 'Halo Rayhan, saya melihat portofolio kamu dan ingin berdiskusi.',
}

export const whatsappUrl = `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(
  whatsapp.message,
)}`

export const contact = {
  number: '05',
  label: 'Kontak',
  title: 'Ayo bikin sesuatu bareng.',
  description:
    'Punya proyek game, butuh aset pixel art, atau ingin berkolaborasi? Kirim pesan, saya senang berdiskusi.',
  email: 'rayhanafdhani2002@gmail.com',
  location: 'Bandung, Jawa Barat',
}
