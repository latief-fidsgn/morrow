import { photos, type Photo } from './images'

export type MenuCategory = 'Coffee' | 'Non-Coffee'

export type MenuItem = {
  name: string
  price: number
  description: string
  category: MenuCategory
  photo: Photo
  note?: string
}

/** Filter keys and their on-screen labels. */
export const menuFilters = [
  { key: 'All', label: 'Semua' },
  { key: 'Coffee', label: 'Coffee' },
  { key: 'Non-Coffee', label: 'Non-coffee' },
] as const
export type MenuFilter = (typeof menuFilters)[number]['key']

export const menu: MenuItem[] = [
  { name: 'House White', price: 28000, category: 'Coffee', photo: photos.houseWhite, note: 'Hot / iced',
    description: 'Espresso dan susu yang silky, balance buat diminum tiap hari.' },
  { name: 'Brown Sugar Cloud', price: 30000, category: 'Coffee', photo: photos.brownSugar, note: 'Signature',
    description: 'Espresso yang smooth, fresh milk, dan gula aren asli Indonesia.' },
  { name: 'After Hours Latte', price: 32000, category: 'Coffee', photo: photos.afterHours, note: 'Darker roast',
    description: 'Profil espresso yang lebih deep, ketemu susu yang creamy.' },
  { name: 'Slow Brew', price: 27000, category: 'Coffee', photo: photos.slowBrew, note: 'Single origin',
    description: 'Kopi seduh manual dengan karakter yang clean dan delicate.' },
  { name: 'Matcha Chapter', price: 32000, category: 'Non-Coffee', photo: photos.matcha, note: 'Hot / iced',
    description: 'Matcha yang earthy, di-balance sama susu yang lembut.' },
  { name: 'Cocoa Notes', price: 29000, category: 'Non-Coffee', photo: photos.cocoa, note: 'Comfort drink',
    description: 'Cokelat yang rich dengan finish yang lembut dan nyaman.' },
]

/** Shown in the full menu card ("Lihat menu lengkap"). */
export const menuExtras = [
  { name: 'Oat milk', price: 6000 },
  { name: 'Extra shot espresso', price: 6000 },
  { name: 'Less sugar / tanpa gula', price: 0 },
]

export const formatPrice = (n: number) => (n === 0 ? 'Gratis' : `Rp${n.toLocaleString('id-ID')}`)
