# MORROW — video promo: dari desain sampai jadi

**Satu hal yang harus diingat penonton:** "Latief merancang website dari desain sampai jadi, dan aku bisa minta dibuatkan."
**Satu tugas yang menjadi tulang cerita:** satu halaman (MORROW) dari kanvas kosong sampai hidup di browser dan ponsel.
**Fakta vs kreatif:** semua yang tampil sebagai produk adalah produk asli: render FigCraft dari `design/morrow.figcraft`, dan komponen React asli dari `src/`. MORROW tetap diberi label konsep portfolio fiktif.

---

## A · "Titik" (rekomendasi)

Paling mudah diikuti orang asing, dan benang merahnya milik brand sendiri: titik terracotta dari "morrow." yang di situs juga jatuh di footer.

- **Device:** satu objek lintas aplikasi. **Form:** rantai objek ke objek, tanpa cut keras.
- **Yang dilihat:** sebuah titik terracotta berpindah dari kanvas FigCraft ke browser, lalu ke ponsel, dan di setiap tempat yang ia sentuh, desain berubah jadi nyata. Rasanya tenang, rapi, dan "dibuat dengan teliti", persis nada MORROW.
- **Dua detik pertama:** kanvas FigCraft gelap dengan wireframe abu-abu dari hero. Kursor menyeret titik clay dan menjatuhkannya di kata "Stay." Dari titik itu riak menyebar: warna, foto bar, dan italic clay mengisi wireframe.
- **Babak:**
  1. hook titik di wireframe
  2. token warna dan tipe meletup dari titik
  3. komponen dirakit, kursor menyeret Menu card
  4. halaman desktop dan mobile tersusun
  5. ✦ frame terangkat keluar dari FigCraft, berubah jadi jendela browser
  6. situs hidup: scroll, filter "Coffee" diklik, stempel berputar
  7. browser menyusut jadi ponsel
  8. titik jatuh dari wordmark footer dan beriak jadi medan hijau hutan
  9. end card: tombol "Hubungi aku" diklik
- **Look:** dua dunia. Kanvas editor charcoal `#252923` dengan grid titik yang bernapas, lalu kertas `#F3F0E7` milik situs. Penutup di medan forest `#343C32` dengan rings yang beriak. Huruf memakai Instrument Serif, DM Sans, dan IBM Plex Mono (huruf produk sendiri). Aksen clay `#A84B26` dijatah: titik, kata italic, dan tombol akhir.
- **Suara:** musik lo-fi akustik hangat. Klik kursor, "pop" lembut saat token muncul, whoosh pelan saat frame terangkat, satu "tik" saat titik jatuh.

## B · "Mundur dari jadi"

- **Device:** hasil dulu. **Form:** satu zoom-out panjang yang "memutar balik" proses.
- **Yang dilihat:** situs jadi diputar penuh layar, lalu kamera terus mundur. Ternyata itu browser di samping FigCraft. Lapisan desain dikupas mundur sampai kanvas kosong, lalu semuanya dirakit maju lagi dalam sekejap. Rasanya: "oh, segini detail prosesnya."
- **Dua detik pertama:** hero MORROW full-bleed, foto bar bergerak parallax, judul "Seduh. Singgah. Stay." baru mendarat.
- **Babak:**
  1. situs hidup
  2. tarik mundur ke browser
  3. tarik mundur ke FigCraft (frame yang sama)
  4. layer dikupas ke komponen
  5. dikupas ke token
  6. kanvas kosong
  7. rewind maju kilat sampai jadi
  8. ponsel
  9. end card
- **Look:** sama seperti A, tapi urutannya terbalik: dimulai dari kertas terang, menggelap ke kanvas, lalu terang lagi.
- **Suara:** musik dengan efek tape-rewind saat mundur, lalu beat masuk saat maju kembali.

## C · "Rancang. Bangun. Hidupkan." (yang berani)

- **Device:** tipografi membawa argumen. **Form:** cut di ketukan, dengan match-cut pada titik clay.
- **Yang dilihat:** pola tiga kata pendek milik situs ("Seduh. Singgah. Stay.") dipakai ulang jadi kata kerja prosesnya. Kata raksasa Instrument Serif berganti di ketukan, di atas medan warna forest / clay / paper. Setiap kata membuka sekilas bukti nyata: sheet komponen, scroll situs, layout mobile. Energinya lebih cepat dan cocok untuk Reels.
- **Dua detik pertama:** "Seduh." raksasa terpotong tepi di medan forest. Di ketukan kedua, kata itu terbelah dan dari baliknya muncul "Rancang." dengan kanvas FigCraft di belakangnya.
- **Babak:**
  1. Seduh → Rancang (kanvas)
  2. Bangun (komponen dirakit)
  3. Hidupkan (situs discroll)
  4. Rapi (ponsel)
  5. "Website kamu berikutnya?"
  6. end card
- **Look:** medan warna brand bergantian, dipicu titik yang menutup lensa. Bukti produk tampil di jendela yang terpotong kata.
- **Suara:** beat lebih tegas; setiap kata jatuh di ketukan.

---

## Alat (berlaku untuk storyline mana pun)

| Alat | Tugas |
|---|---|
| **HyperFrames** | Komposisi induk dan render MP4: semua babak, transisi, teks, end card, musik dan SFX. Bisa diedit di HyperFrames Studio. |
| **Remotion** | Babak "situs hidup": me-render komponen React asli MORROW (`src/sections`), dengan scroll dan reveal digerakkan per frame. Hasilnya klip MP4 yang dipasang di HyperFrames. Dipasang di `promo/remotion/` supaya dependensi situs tidak ikut berubah. |
| **FigCraft** | Render asli kanvas, foundations, komponen, dan halaman (PNG/SVG 2×) untuk babak desain. Tidak ada mockup karangan. |
| **bang-motion** | Arah gaya dan aturan anti-slideshow: style brief, tanda tangan gerak (titik clay), latar yang selalu bergerak, uji struktur sebelum diserahkan. |
| **media-use** | Musik dan SFX gratis (bila tidak ada musik sendiri). |
| **ffmpeg** | Sudah terpasang: penggabungan frame dan encode akhir. |

**Asumsi:**
- Durasi 32–40 dtk.
- 16:9, 1920×1080, 30 fps (versi 9:16 untuk Reels bisa menyusul).
- Musik dan SFX dari pustaka gratis.
- Tanpa voiceover dan tanpa subtitle.
- Copy campuran Indonesia–Inggris seperti situsnya.
- End card memakai Instagram @latief.fi.
