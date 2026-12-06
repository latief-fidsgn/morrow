import { photos, type Photo } from './images'

/** Fictional editorial samples written for the MORROW concept — not published journalism. */
export type Article = {
  slug: string
  title: string
  category: string
  excerpt: string
  readingTime: string
  photo: Photo
  body: string[]
}

export const articles: Article[] = [
  {
    slug: 'a-different-way-to-start-your-morning',
    title: 'A Different Way to Start Your Morning',
    category: 'Ritual',
    readingTime: '4 menit baca',
    photo: photos.morning,
    excerpt: 'Soal milih sepuluh menit yang tenang daripada scrolling, dan apa jadinya secangkir kopi kalau kita benar-benar memperhatikannya.',
    body: [
      'Kebanyakan pagi dimulai sebelum kita siap. HP sudah menyala, inbox sudah penuh, dan kopi pertama cuma diminum sambil jalan ke tempat lain.',
      'Kami lagi nyoba sesuatu yang lebih kecil. Sepuluh menit, tanpa layar, satu cangkir. Lihat bloom-nya waktu air pertama kali ketemu bubuk kopi. Sadar bahwa cahaya di meja dapur terlihat beda waktu musim kemarau. It is not a productivity trick, dan nggak akan mengubah hidupmu. Tapi mungkin mengubah hari Selasamu.',
      'Inti dari ritual bukan ritualnya. Tapi perhatian yang dia minta. Kopi yang dibuat pelan-pelan itu semacam janji kecil ke diri sendiri: bagian hari ini punyamu.',
      'Jadi besok, coba sekali aja. Giling manual kalau bisa. Duduk dekat jendela kalau ada. Biarkan kopinya agak dingin sebelum habis. The rest of the day will still be there.',
    ],
  },
  {
    slug: 'understanding-the-art-of-slow-brewing',
    title: 'Understanding the Art of Slow Brewing',
    category: 'Craft',
    readingTime: '6 menit baca',
    photo: photos.brewing,
    excerpt: 'Pour-over itu bukan soal alat, tapi soal sabar. Panduan singkat tentang apa yang sebenarnya terjadi di dalam filter.',
    body: [
      'Slow brewing sering dianggap ribet: gooseneck kettle, timbangan, timer, dan istilah kayak bloom atau bypass. Padahal intinya sederhana. Air mengalir lewat kopi, dan makin pelan dan rata alirannya, makin banyak rasa yang keluar.',
      'Mulai dari gilingan. Terlalu halus, airnya mandek dan rasa pahit ikut keluar. Terlalu kasar, airnya lewat terlalu cepat dan hasilnya tipis. Di antara garam meja dan pasir kasar adalah titik awal yang aman — lidahmu yang nanti kasih tahu arahnya.',
      'Lalu bloom: tuang sedikit air, cukup buat membasahi bubuk, terus tunggu tiga puluh detik sementara kopi yang fresh melepas gasnya. Kelihatannya sepele. Tapi itulah bedanya kopi yang terasa muddy dan yang terasa clear.',
      'Sisanya soal ritme. Tuang memutar pelan-pelan, jaga permukaannya rata, dan biarkan selesai. Slow Brew kami dibuat persis begini, satu cangkir dalam satu waktu — makanya kami juga nggak akan pernah buru-buru kamu waktu minumnya.',
    ],
  },
  {
    slug: 'a-space-for-creative-minds',
    title: 'A Space for Creative Minds',
    category: 'Culture',
    readingTime: '5 menit baca',
    photo: photos.creative,
    excerpt: 'Kenapa ide yang belum selesai butuh tempat, dan apa yang kami pelajari dari orang-orang di meja panjang.',
    body: [
      'Setiap kafe pada akhirnya jadi kantor buat seseorang. Dari awal kami memutuskan bahwa ini bukan masalah yang harus diatur, tapi justru alasan kami ada.',
      'Meja panjang adalah furnitur pertama yang kami pilih. Orang asing duduk bersebelahan — kedengarannya awkward, tapi ternyata jarang. Desainer duduk di samping mahasiswa. Yang lagi sketsa logo pinjam pulpen dari yang lagi nulis skripsi. Obrolan yang nggak bakal terjadi di meja berdua jadi dimulai.',
      'Musiknya pelan, wifi-nya jujur, colokannya banyak. Kami taruh buku catatan dan beberapa kamera film di rak, karena benda bisa mengundang orang untuk bikin sesuatu. Dan kami coba selalu ingat: ruang kreatif yang baik itu sebenarnya soal izin — buat stay, buat mikir, buat ninggalin sesuatu yang belum selesai dan balik lagi besok.',
      'Kalau kamu punya ide yang belum benar-benar siap, bawa aja ke sini. There is room for it here.',
    ],
  },
]
