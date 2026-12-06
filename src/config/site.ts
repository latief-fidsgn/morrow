/**
 * Business information for MORROW.
 *
 * MORROW is a fictional portfolio concept. Every value below — address,
 * phone, WhatsApp number, opening hours and social accounts — is
 * DEMONSTRATION DATA. Replace it before using this project for a real business.
 */

/** International format, digits only, no "+" (e.g. 6281234567890). Demo number. */
export const WHATSAPP_NUMBER = '6281234567890'

export const WHATSAPP_MESSAGE = 'Halo MORROW! Mau tanya-tanya soal kopi dan menunya dong.'

const address = {
  street: 'Jl. Diponegoro No. 25',
  city: 'Serang',
  region: 'Banten',
  country: 'Indonesia',
  countryCode: 'ID',
}

export const fullAddress = `${address.street}, ${address.city}, ${address.region}, ${address.country}`

export const site = {
  name: 'MORROW',
  tagline: 'A place between moments.',
  statement: 'Coffee, culture, and everything in between.',
  description:
    'MORROW — independent specialty coffee & creative space di Serang. Kopi yang diseduh pelan, tempat yang bikin betah, dan ruang buat semua hal in between.',
  isDemo: true,
  /** Opening hours are evaluated in this time zone for the live "lagi buka / lagi tutup" badge. */
  timeZone: 'Asia/Jakarta',
  address,
  hours: [
    { label: 'Senin – Jumat', time: '08.00 – 22.00', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '22:00' },
    { label: 'Sabtu – Minggu', time: '08.00 – 23.00', days: ['Saturday', 'Sunday'], opens: '08:00', closes: '23:00' },
  ],
  phone: { display: '+62 812-3456-7890', tel: '+6281234567890' },
  instagram: { handle: '@morrow.coffee', url: 'https://www.instagram.com/' },
  /** Google Maps directions link. Swap for a place URL once a real location exists. */
  mapsUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(fullAddress)}`,
  /** Keyless Google Maps embed for the Visit section. */
  mapsEmbedUrl: `https://www.google.com/maps?q=${encodeURIComponent(fullAddress)}&output=embed`,
}

export const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

export const nav = [
  { label: 'Menu', href: '#menu' },
  { label: 'Space', href: '#space' },
  { label: 'Notes', href: '#journal' },
  { label: 'Cerita', href: '#about' },
  { label: 'Kunjungi', href: '#visit' },
]
