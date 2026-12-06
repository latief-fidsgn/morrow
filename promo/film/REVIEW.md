# REVIEW — MORROW "Titik"

## Keputusan kreatif
- Storyline A "Titik" dipakai. B ("Mundur dari jadi") dan C ("Rancang. Bangun. Hidupkan.") tidak dibangun.
- Benang merah: satu titik clay. Ia jatuh sebagai titik "Stay.", meletupkan token warna lalu masuk ke swatch clay, lepas dari wordmark footer di ponsel, lalu memanjang jadi tombol "Hit me up".
- Semua UI asli:
  - jendela FigCraft (tangkapan PrintWindow);
  - render dari `design/morrow.figcraft`;
  - situs React asli yang dirender Remotion frame per frame dengan jam virtual.
- Kanvas memakai warna kanvas FigCraft yang asli (#D9D6CC), bukan charcoal seperti di rencana awal.
- Frame mobile di babak halaman (S4) dihapus. Ponsel muncul sekali saja, hidup, di S7.
- Spesimen tipe di S2 dihapus supaya babak fondasi tidak sesak.
- Durasi 38.5 s, lebih panjang dari 36 s di rencana, karena klip mobile dibiarkan utuh sampai titik wordmark jatuh.

## Yang diukur
- `check`: ok, tanpa error.
- Snapshot dilihat di semua frame QA SPEC, plus sheet review, seam, dan phone.
- Klik filter "Coffee" dan kursor di klip Remotion diverifikasi frame per frame.

## Yang tidak dicek
- Suara hanya diukur, tidak didengar: -16.7 LUFS, true peak -1.1 dBTP (gain +2.2 dB di file jadi; volume di index.html sudah disamakan).
- Sambungan loop musik ada di 18.29 s (potongan di batas bar, crossfade 80 ms). Dengarkan bagian ini.

## Peringatan yang sengaja dibiarkan
- `text_below_floor`: label frame FigCraft dan URL `morrowcoffee.pages.dev` adalah chrome UI asli, bukan teks untuk dibaca.
- `line_unread` "morrowcoffee.pages.dev": URL tetap tampil 16.6–25.4 s. Peringatan muncul karena punch-in sempat mendorongnya keluar frame.
- `nested_media_start_basis_ambiguous`: waktu video memang lokal terhadap adegan browser.

## Shot terlemah
- **Banjir paper di 14.2–14.6 s.** Iris bulat di atas UI FigCraft terbaca sebagai "lingkaran". Dengan waktu lebih, ganti dengan wipe yang dipicu tepi frame hero yang terangkat.
- **Punch-in filter.** Tepi kanan jendela masih terlihat. Skala 1.6 atau origin yang digeser akan memenuhi frame.
