/**
 * Every photograph on the site lives here.
 * All images are from Unsplash under the Unsplash License (free to use, attribution appreciated).
 * To replace a photo: change `id` (the part after "photo-" in an images.unsplash.com URL),
 * update `w`/`h` to the new aspect ratio, the alt text and the credit.
 */
export type Photo = {
  id: string
  alt: string
  /** Intrinsic ratio, used for width/height attributes to prevent layout shift. */
  w: number
  h: number
  credit: { name: string; url: string }
}

const u = (slug: string) => `https://unsplash.com/photos/${slug}`

export const photos = {
  hero: {
    id: '1762657440603-67275ae3f7f8',
    alt: 'A barista pours steamed milk into a cup of espresso in low, warm light',
    w: 1000, h: 1500,
    credit: { name: 'Kaylee Stoll', url: u('barista-pouring-milk-into-a-cup-of-coffee-4ETUp0ua8gQ') },
  },
  idea: {
    id: '1586792106950-8f02ebb373c1',
    alt: 'A small glass cup of black coffee on a white table, lit by soft daylight',
    w: 1000, h: 1250,
    credit: { name: 'Goran Ivos', url: u('brown-glass-cup-on-white-table-f7MtheMfksk') },
  },
  houseWhite: {
    id: '1680381792123-676305af82d8',
    alt: 'A cappuccino with a leaf of latte art on a dark wooden counter',
    w: 1000, h: 1250,
    credit: { name: 'Scott Soltys-Curry', url: u('a-cappuccino-sitting-on-top-of-a-wooden-table--5Y5x_oZcnc') },
  },
  brownSugar: {
    id: '1592663527359-cf6642f54cff',
    alt: 'Fresh milk poured into two glasses of iced coffee on a wooden board',
    w: 1000, h: 1390,
    credit: { name: 'tabitha turner', url: u('pouring-cream-into-iced-coffee-F0Wd4djYvSA') },
  },
  afterHours: {
    id: '1760175445000-0e01e193d1cd',
    alt: 'A latte with rosetta latte art on a saucer, in deep evening shadow',
    w: 1500, h: 1000,
    credit: { name: 'nameless 3791', url: u('a-cup-of-coffee-with-latte-art-on-a-saucer-5nYLHK68TLM') },
  },
  slowBrew: {
    id: '1759259639356-7c6e74eed1ec',
    alt: 'Hot water poured from a gooseneck kettle into a white pour-over dripper',
    w: 1000, h: 1500,
    credit: { name: 'Nadia Valko', url: u('pouring-hot-water-over-coffee-grounds-in-a-pour-over-brewer-F0XGFD9Z1Uk') },
  },
  matcha: {
    id: '1515823064-d6e0c04616a7',
    alt: 'A matcha latte with a heart of latte art in a white ceramic cup',
    w: 1500, h: 1000,
    credit: { name: 'Jason Leung', url: u('white-ceramic-teacup-filled-of-matcha-tea-Z-hvocTfR_s') },
  },
  cocoa: {
    id: '1542990253-0d0f5be5f0ed',
    alt: 'Hot chocolate poured into a white mug, with chocolate pieces on the table',
    w: 1000, h: 1500,
    credit: { name: 'Maddi Bazzocco', url: u('chocolate-coffee-pouring-in-white-mug-MjZq7A2RJxQ') },
  },
  bar: {
    id: '1627594843456-d5db02355026',
    alt: 'A wooden coffee bar under an arched ceiling, with shelves of bottles and plants',
    w: 1000, h: 1335,
    credit: { name: 'Bibi Pace', url: u('brown-wooden-counter-desk-with-bottles-and-green-plants-goVkUb6wVuk') },
  },
  communal: {
    id: '1728761390316-935ffeb3fbcc',
    alt: 'A long wooden communal table beside a tall window framing a green tree',
    w: 1000, h: 1500,
    credit: { name: 'Dmitrii Filatov', url: u('a-dining-room-with-a-table-and-chairs-and-a-large-window-j6ERcKXdlXw') },
  },
  reading: {
    id: '1758610605872-3195caed0bdd',
    alt: 'A café reading corner with tall bookshelves and window seating',
    w: 1500, h: 1000,
    credit: { name: 'BanhKem 236', url: u('cozy-cafe-interior-with-bookshelves-and-seating-areas-xoKbH8VERR0') },
  },
  interior: {
    id: '1633073490205-27c0ad419a84',
    alt: 'A quiet, minimal café interior with wooden tables and a wall of windows',
    w: 1500, h: 1000,
    credit: { name: 'Takafumi Yamashita', url: u('a-table-and-chairs-in-a-room-with-large-windows-FTvkl9IJ5zw') },
  },
  workspace: {
    id: '1623658877772-69ae99a89304',
    alt: 'A person working on a laptop at a long table in a bright café',
    w: 1500, h: 1000,
    credit: { name: 'Syauqy Ayyash', url: u('a-man-sitting-at-a-table-with-a-laptop-Y5C2C3fU8yM') },
  },
  prep: {
    id: '1541469406036-71229832e06e',
    alt: 'Water poured from a kettle into a glass pour-over brewer on the bar',
    w: 1000, h: 1500,
    credit: { name: 'Eiliv Aceron', url: u('person-pouring-water-in-clear-glass-jar-XP5zW2ngk9w') },
  },
  ritual: {
    id: '1790689893625-aa90a7ec18b2',
    alt: 'An espresso machine on a counter in a sunlit café',
    w: 1000, h: 1335,
    credit: { name: 'Haberdoedas', url: u('espresso-machine-in-sunlit-cafe-6PzPt2-nieU') },
  },
  people: {
    id: '1516197370049-569c4eaba1d6',
    alt: 'Two people talking across the counter of a small shop',
    w: 1500, h: 1000,
    credit: { name: 'Toa Heftiba', url: u('man-and-woman-talking-in-front-of-gray-tabletop-inside-shop-Oyf1-w0lxbE') },
  },
  pause: {
    id: '1649220058039-e81e690e28ef',
    alt: 'Black and white photograph of a woman reading a book in an armchair',
    w: 1500, h: 1080,
    credit: { name: 'zero take', url: u('a-woman-sitting-in-a-chair-reading-a-book-M5Fq1UcaUmI') },
  },
  morning: {
    id: '1781460877110-6988cbaf0eb0',
    alt: 'A steaming mug on a sunlit wooden surface',
    w: 1500, h: 1030,
    credit: { name: 'Barney Goodman', url: u('a-steaming-mug-on-a-sunlit-wooden-surface-Di2oDZKW2es') },
  },
  brewing: {
    id: '1758221052634-33f352d1318b',
    alt: 'Hot water pouring into a paper pour-over filter over a glass cup',
    w: 1000, h: 1500,
    credit: { name: 'Marie G.', url: u('hot-water-pouring-into-a-pour-over-coffee-filter-a0v-gPTSopg') },
  },
  creative: {
    id: '1555095160-5ef61be755c9',
    alt: 'A vintage film camera beside an open notebook and a roll of film',
    w: 1000, h: 1335,
    credit: { name: 'Denise Karis', url: u('a-camera-and-a-notebook-on-a-table-HABTRI-7ZLc') },
  },
  closing: {
    id: '1635236796520-68dd8df87895',
    alt: 'A small round table and two stools by a window, next to a leafy plant',
    w: 1000, h: 1420,
    credit: { name: 'Ronnarit Jirathanyakorn', url: u('a-table-and-two-stools-in-a-room-GNfGGBp-oHg') },
  },
} satisfies Record<string, Photo>

export const photoUrl = (p: Photo, w: number) =>
  `https://images.unsplash.com/photo-${p.id}?auto=format&fit=crop&w=${w}&q=75`
