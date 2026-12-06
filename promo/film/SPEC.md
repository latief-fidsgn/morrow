# SPEC — MORROW "Titik" (storyline A)

GOAL:    Penonton melihat satu website lahir dari kanvas desain sampai hidup di browser dan ponsel, lalu tahu bisa menghubungi Latief (@latief.fi) untuk dibuatkan.
OUTPUT:  HyperFrames, 1920 x 1080, 30 fps. Klip situs hidup dari Remotion (komponen React asli MORROW) dipasang sebagai footage.
TIME:    38.5 s x 30 = 1155 frame. Tanpa VO; musik lo-fi akustik 105 bpm (katalog HeyGen) + SFX bawaan (Pixabay).

LOOK
- Tiga dunia, satu palet brand:
    1. Kanvas — UI FigCraft asli (tangkapan jendela 1920x1080), area kanvas #D9D6CC (warna kanvas asli) dengan grid titik 24 px yang bernapas (opacity .06↔.13 per 2 s).
  2. Browser — latar paper #F3F0E7, grain 2 %, sapuan cahaya hangat (radial 900 px, #FFFFFF 35 %) bergeser 120 px per adegan.
  3. Kontak — medan forest #343C32, Rings brand (stroke paper 7 %) beriak keluar dari titik.
- Tinta: paper #F3F0E7 di gelap, forest #343C32 di terang. Aksen clay #A84B26 hanya pada: titik, satu kata italic per kalimat, tombol "Hit me up". clay-soft #E39A72 untuk kata italic di forest.
- Huruf (huruf produk sendiri): Instrument Serif 400, 104 px, tracking -1.5 %, untuk kalimat film; DM Sans 500, 34 px, untuk label; IBM Plex Mono 400, 26 px, hanya untuk URL di bar browser.
- Kedalaman: jendela browser radius 18 px, bayangan 0 40 px 90 px rgba(37,41,35,.28); ponsel radius 56 px, bingkai charcoal #252923 14 px, bayangan sama.

OBJECTS
- Titik: lingkaran clay 26 px, bayangan kontak 0 6 12 rgba(0,0,0,.25) — titik dari wordmark "morrow.", pemandu mata seluruh film.
- Kursor: panah 52 px (4.8 % tinggi frame), isi paper, garis charcoal 2 px; klik = scale .86 → 1 dalam 6 frame.
- Jendela FigCraft (tangkapan asli), frame desain (render FigCraft asli dari design/morrow.figcraft), browser (bar 64 px, 3 titik, URL morrowcoffee.pages.dev), ponsel 390x844.
- Wireframe hero: blok abu #4A4A4A / #5A5A5A sesuai tata letak hero asli.

MOTION
- Datang: expo.out 0.7–0.9 s. Kamera: power2.inOut 0.8–1.2 s. Keluar/tembus: power3.in 0.35–0.5 s, 40 % lebih pendek dari datang.
- Kata kalimat film: per kata blur 8 px → 0 dan opacity 0 → 1, 0.15 s, jarak 0.08 s, tanpa translate. Keluar: blur-out 0.2 s.
- Titik/pop: back.out(1.6) pada posisi & skala, tidak pada opacity.
- Motion blur render: data-motion-blur="on".

SHOTS (detik film)
1. 0.0–3.0   Titik — wireframe halaman di kanvas FigCraft. Kursor membawa titik clay dari kanan (0.25–1.55), menjatuhkannya sebagai titik "Stay." (1.7). Iris dari titik (1.75–2.7) membuka render desain asli.
2. 3.0–6.4   Fondasi — kamera ke papan Warna; titik terbang melengkung lalu 10 swatch asli meletup darinya (3.97, stagger .05), titik masuk ke swatch clay. "Start dari *desain*" (3.7–6.25).
3. 6.35–10.0 Komponen — kamera ke sheet komponen; kursor menyeret Menu card (7.7–9.2), kamera ikut, kartu jatuh di slot halaman lalu berubah jadi kartu berfoto; punch-in 1.12.
4. 10.1–14.0 Halaman — tarik mundur ke halaman desktop penuh, whip ke footer (11.1–12.7) dan kembali ke hero (12.9–13.8). "Detailnya *niat banget*" (11.1–13.65).
5. 14.0–16.6 ✦ Keluar dari kanvas — hero terangkat (scale 1.06, bayangan tumbuh), FigCraft blur 12 px dan jatuh 40 px; paper membanjir dari hero; jendela browser merakit diri, URL morrowcoffee.pages.dev diketik.
6. 16.6–25.7 Hidup — klip Remotion desktop (media-start 1.4): "Terus jadi *website beneran*" (16.7–18.35), jendela maju .78→1 (18.3–19.1), punch-in 1.45 ke filter, klik "Coffee" (19.7), galeri, stempel.
7. 25.4–30.9 Ponsel — jendela melipat jadi ponsel (clip-path 0.8 s), klip Remotion mobile sampai titik wordmark footer jatuh. "Di HP pun *tetap kece*" (26.4–30.2).
8. 30.8–33.4 Titik jatuh — titik lepas dari ponsel, jatuh-memantul (impact 31.55), forest membanjir dari titik itu, titik melompat ke tengah, Rings beriak. "Mau website *kayak gini juga?*" (32.85).
9. 34.2–38.5 Hubungi — titik memanjang jadi tombol "Hit me up →", kursor klik (35.6); WhatsApp 0821-1284-4181 · latief.fidsgn@gmail.com · @latief.fi; "built by Latief" Tahan sampai 38.5.

BANNED: void gelap dengan benda kecil mengambang; glow/bloom/partikel; gradien ungu-biru; label mono kapital bernomor dan pill dekoratif di luar UI produk; semua elemen fade + naik; judul bergerak setelah mendarat; tiga kartu sejajar; logo di pojok; mockup UI karangan (semua UI asli: FigCraft, render desain, komponen React); domain palsu (URL = morrowcoffee.pages.dev).

QA: 1.45, 2.4, 4.6, 5.6, 9.0, 10.3, 12.0, 14.3, 15.2, 16.4, 18.0, 19.9, 24.0, 26.0, 28.0, 31.3, 32.2, 34.0, 37.5.
