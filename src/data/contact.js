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
  // Kata beraksen (miring) ditaruh di tengah: titleLead + titleAccent + titleTail
  titleLead: 'Mari',
  titleAccent: 'terhubung',
  titleTail: 'dan berkolaborasi.',
  description:
    'Terbuka untuk kolaborasi, program ambassador, kerja sama komunikasi dan media, maupun proyek kreatif.',
  email: 'rayhanafdhani2002@gmail.com',
  location: 'Bandung, Jawa Barat',
}
