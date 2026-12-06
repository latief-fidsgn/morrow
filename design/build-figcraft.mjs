// Builds design/morrow.figcraft: the MORROW website as a design file (foundations, components, desktop + mobile pages).
// Run:  node design/build-figcraft.mjs  (writes design/morrow.script.json, then runs it through figcraft-cli)
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const DIR = path.dirname(fileURLToPath(import.meta.url)).replaceAll('\\', '/')
const CLI = 'C:/Program Files/ArtCraft/FigCraft/figcraft-cli.exe'
const IMG = (k) => `${DIR}/images/${k}.jpg`

// ---------------------------------------------------------------- script plumbing
const steps = []
let n = 0
const uid = (p = 'n') => `${p}${++n}`
const S = (command, params, as) => (steps.push(as ? { command, params, as } : { command, params }), as)
const field = (p) => p.map((i) => `children/${i}`).join('/') + (p.length ? '/id' : '')
const ref = (as, p = []) => (p.length ? { $ref: as, field: field(p) } : { $ref: as })

// ---------------------------------------------------------------- tokens
const C = {
  forest: '#343C32', sage: '#78806B', moss: '#5A6150', stone: '#B8B6A4', linen: '#DDD9CC',
  paper: '#F3F0E7', charcoal: '#252923', clay: '#A84B26', 'clay-soft': '#E39A72', 'clay-deep': '#9A4321',
}
const roles = {
  forest: 'Permukaan utama, heading', sage: 'Aksen pendukung', moss: 'Teks kecil di latar terang (AA)',
  stone: 'Permukaan redup, kartu', linen: 'Permukaan section', paper: 'Latar halaman',
  charcoal: 'Overlay foto, teks body', clay: 'Aksen, CTA', 'clay-soft': 'Aksen di latar gelap', 'clay-deep': 'Hover di atas clay',
}
const hexA = (name, a) => C[name] + Math.round(a * 255).toString(16).padStart(2, '0').toUpperCase()
/** 'forest' → bound variable; ['forest', .8] → that colour at 80%; '#hex' → raw. */
const paint = (c) => (Array.isArray(c) ? { fills: [hexA(c[0], c[1])] } : c.startsWith('#') ? { fills: [c] } : { fill: { $var: `color/${c}` } })
const strokeOf = (c, w = 1) => ({ strokes: [Array.isArray(c) ? hexA(c[0], c[1]) : C[c] ?? c], strokeWeight: w, strokeAlign: 'inside' })

const serif = 'Instrument Serif', sans = 'DM Sans', mono = 'IBM Plex Mono'
const TS = {
  'Display/XL': { fontFamily: serif, fontSize: 152, lineHeight: '90%', letterSpacing: '-1.5%' },
  'Display/L': { fontFamily: serif, fontSize: 88, lineHeight: '95%', letterSpacing: '-1.5%' },
  'Display/M': { fontFamily: serif, fontSize: 48, lineHeight: '95%', letterSpacing: '-1.5%' },
  'Display/S': { fontFamily: serif, fontSize: 30, lineHeight: '100%', letterSpacing: '-1%' },
  'Mobile/Display XL': { fontFamily: serif, fontSize: 60, lineHeight: '90%', letterSpacing: '-1.5%' },
  'Mobile/Display L': { fontFamily: serif, fontSize: 44, lineHeight: '95%', letterSpacing: '-1.5%' },
  Quote: { fontFamily: serif, fontStyle: 'Italic', fontSize: 30, lineHeight: '125%' },
  'Body/L': { fontFamily: sans, fontWeight: 400, fontSize: 18, lineHeight: '165%' },
  'Body/M': { fontFamily: sans, fontWeight: 400, fontSize: 16, lineHeight: '165%' },
  'Body/S': { fontFamily: sans, fontWeight: 400, fontSize: 14, lineHeight: '150%' },
  Label: { fontFamily: sans, fontWeight: 500, fontSize: 15, lineHeight: '120%' },
  Meta: { fontFamily: mono, fontWeight: 400, fontSize: 11, lineHeight: '150%', letterSpacing: '14%', textCase: 'upper' },
  Mono: { fontFamily: mono, fontWeight: 500, fontSize: 14, lineHeight: '140%' },
}

// ---------------------------------------------------------------- node builders
/** Frame. Layout keys go straight to node.set; hug is the default size when a layout has no width/height. */
function F(o, children = []) {
  const { name, w, h, bg, img, x, y, prop, ...props } = o
  if (props.layout && w === undefined && !props.sizingH) props.sizingH = 'hug'
  if (props.layout && h === undefined && !props.sizingV) props.sizingV = 'hug'
  const node = { type: 'frame', name, width: w, height: h, props: { fills: [], ...(bg ? paint(bg) : {}), ...props }, children: children.filter(Boolean) }
  if (props.absolute) Object.assign(node.props, { x: x ?? 0, y: y ?? 0 })
  else if (x !== undefined) Object.assign(node, { x, y })
  if (img) node._img = img
  if (prop) node._prop = prop
  return node
}
const row = (o, c) => F({ layout: 'horizontal', ...o }, c)
const col = (o, c) => F({ layout: 'vertical', ...o }, c)
/** Text with a text style. o.w fixes the width (wraps), o.fill stretches it, o.ranges styles parts. */
function T(text, style, color, o = {}) {
  const props = { ...TS[style], ...paint(color) }
  if (o.w || o.fill) props.textAutoResize = 'height'
  if (o.fill) props.sizingH = 'fill'
  if (o.align) props.textAlign = o.align
  Object.assign(props, o.props)
  // Overriding a font property would detach the style anyway, so such text keeps its own values.
  const custom = Object.keys(o.props ?? {}).some((k) => ['fontFamily', 'fontStyle', 'fontWeight', 'fontSize', 'lineHeight', 'letterSpacing', 'textCase'].includes(k))
  return { type: 'text', characters: text, name: o.name, width: o.w, props, _style: o.unstyled || custom ? undefined : style, _ranges: o.ranges, _prop: o.prop }
}
/** Italic accent on part of a heading, the way every h2 on the site reads. */
const em = (text, part, color) => ({ start: text.indexOf(part), end: text.indexOf(part) + part.length, fontStyle: 'Italic', textFills: [C[color]] })
const vec = (d, o = {}) => ({ type: 'vector', name: o.name ?? 'Vector', path: d, props: { fills: [], ...o.props } })
const ell = (w, h, color, o = {}) => ({ type: 'ellipse', name: o.name ?? 'Dot', width: w, height: h ?? w, ...(o.x !== undefined && { x: o.x, y: o.y }), props: { ...(color ? paint(color) : {}), ...o.props } })
const rect = (w, h, color, o = {}) => ({ type: 'rectangle', name: o.name ?? 'Rectangle', width: w, height: h, props: { ...(color ? paint(color) : { fills: [] }), ...o.props } })
/** Instance placeholder: made after its tree, then moved into place. */
const I = (comp, o = {}) => ({ _inst: { comp, ...o } })

const comps = {} // component name → step name
const styleIds = {} // text style name → step name

/** Creates a tree, then its instances, images, text styles, ranges and component properties. */
function build(tree, { parent, as = uid() } = {}) {
  const insts = [], imgs = [], styles = {}, ranges = [], defs = []
  const strip = (node, p) => {
    const { children, _img, _style, _ranges, _prop, ...rest } = node
    for (const k of Object.keys(rest)) if (rest[k] === undefined) delete rest[k]
    if (_img) imgs.push([p, _img])
    if (_style) (styles[_style] ??= []).push(p)
    if (_ranges) ranges.push([p, _ranges])
    if (_prop) defs.push([p, _prop])
    if (children?.length) {
      const kids = []
      children.filter(Boolean).forEach((c, i) => {
        if (c._inst) insts.push({ parent: p, index: i, ...c._inst })
        else kids.push(strip(c, p.concat(kids.length)))
      })
      if (kids.length) rest.children = kids
    }
    return rest
  }
  const root = strip(tree, [])
  S('node.create', { ...root, ...(parent && { parent }), select: false }, as)

  for (const it of insts) {
    const ia = uid('i')
    S('instance.create', { component: ref(comps[it.comp]), parent: ref(as, it.parent) }, ia)
    S('node.reorder', { id: ref(ia), index: it.index })
    if (it.props) S('instance.setProperties', { ids: [ref(ia)], properties: it.props })
    if (it.set) S('node.set', { ids: [ref(ia)], ...it.set })
    if (it.scale && it.scale !== 1) S('transform.scale', { ids: [ref(ia)], factor: it.scale })
    if (it.color || it.img || it.child || it.swap) {
      const g = uid('g')
      S('node.get', { id: ref(ia) }, g)
      if (it.color) S('node.set', { ids: [ref(g, [0])], strokes: [C[it.color] ?? it.color] })
      if (it.child) S('node.set', { ids: [ref(g, [0])], ...it.child })
      if (it.img) S('image.place', { path: IMG(it.img), target: ref(g, [0]), mode: 'fill' })
      if (it.swap) S('instance.swap', { ids: [ref(g, [it.swap[0]])], component: ref(comps[it.swap[1]]) })
    }
    if (it.prop) defs.push([null, { ...it.prop, layer: ref(ia) }])
  }
  for (const [p, k] of imgs) S('image.place', { path: IMG(k), target: ref(as, p), mode: 'fill' })
  for (const [s, ps] of Object.entries(styles)) if (styleIds[s]) S('style.apply', { ids: ps.map((p) => ref(as, p)), style: s })
  for (const [p, rs] of ranges) for (const r of rs) S('text.style', { id: ref(as, p), ...r })
  for (const [p, d] of defs) {
    const { layer, ...rest } = d
    S('component.addProperty', { id: ref(as), layer: layer ?? ref(as, p), ...rest })
  }
  return as
}
/** A main component on the Components page. */
function component(name, tree, x, y) {
  const as = build({ ...tree, type: 'component', name, x, y })
  comps[name] = as
  return as
}

// ---------------------------------------------------------------- file setup
for (const f of ['DMSans.ttf', 'DMSans-Italic.ttf', 'IBMPlexMono-Regular.ttf', 'IBMPlexMono-Medium.ttf'])
  S('text.loadFont', { path: `${DIR}/fonts/${f}` })

const pages = {}
S('page.list', {}, 'pl')
S('page.rename', { id: { $ref: 'pl', field: '0/id' }, name: 'Cover' })
for (const p of ['Foundations', 'Components', 'Website — Desktop', 'Website — Mobile']) pages[p] = S('page.add', { name: p }, uid('p'))
const goto = (p) => S('page.select', p === 'Cover' ? { index: 0 } : { id: ref(pages[p]) })

S('variable.createCollection', { name: 'MORROW' }, 'col')
for (const [k, v] of Object.entries(C)) S('variable.create', { collection: ref('col'), name: `color/${k}`, type: 'color', value: v, description: roles[k] })

// ================================================================ FOUNDATIONS
goto('Foundations')
S('page.setBackground', { color: '#E9E6DD' })

const heading = (kicker, title) =>
  col({ gap: 12, sizingH: 'fill' }, [T(kicker, 'Meta', 'clay'), T(title, 'Display/M', 'forest', { unstyled: true })])

build(
  col({ name: 'Colors', x: 0, y: 0, w: 1440, bg: 'paper', padding: 64, gap: 40, cornerRadius: 32 }, [
    heading('01 · Foundations', 'Warna'),
    T('Hijau hutan dan linen dari ruang yang tenang, terracotta dari tanah liat cangkir. Semua warna di bawah adalah variabel "MORROW / color/*" — warna di halaman terikat ke variabel ini.', 'Body/L', 'charcoal', { w: 760, unstyled: true }),
    row({ gap: 20, wrap: true, crossGap: 32, sizingH: 'fill' },
      Object.keys(C).map((k) =>
        col({ name: k, w: 240, gap: 10 }, [
          rect(240, 150, k, { name: 'Swatch', props: { cornerRadius: 20, ...(k === 'paper' ? strokeOf(['forest', 0.15]) : {}) } }),
          T(k, 'Label', 'forest', { unstyled: true }),
          T(C[k], 'Mono', 'moss', { unstyled: true }),
          T(roles[k], 'Body/S', ['charcoal', 0.75], { fill: true, unstyled: true }),
        ]),
      ),
    ),
  ]),
)

// Type specimens double as the source of the text styles.
const specimens = [
  ['Display/XL', 'Seduh. Singgah.', 'Instrument Serif 152 / 90% · hero'],
  ['Display/L', 'Good things, made thoughtfully.', 'Instrument Serif 88 / 95% · heading section'],
  ['Display/M', 'Seduh.', 'Instrument Serif 48 / 95% · kartu pilar, modal'],
  ['Display/S', 'House White', 'Instrument Serif 30 / 100% · judul kartu'],
  ['Mobile/Display XL', 'Seduh. Singgah.', 'Instrument Serif 60 · hero mobile'],
  ['Mobile/Display L', 'Good things,', 'Instrument Serif 44 · heading mobile'],
  ['Quote', '“Somewhere between the first sip…”', 'Instrument Serif Italic 30 / 125%'],
  ['Body/L', 'Kopi yang diseduh pelan, tempat yang bikin betah.', 'DM Sans 18 / 165% · lead paragraph'],
  ['Body/M', 'Espresso dan susu yang silky, balance buat diminum tiap hari.', 'DM Sans 16 / 165% · body'],
  ['Body/S', 'Harga dalam Rupiah. Senin – Jumat 08.00 – 22.00', 'DM Sans 14 / 150% · caption, info'],
  ['Label', 'Lihat menu', 'DM Sans Medium 15 · tombol, filter'],
  ['Meta', '01 — Menu', 'IBM Plex Mono 11 / +14% / uppercase · label section'],
  ['Mono', 'Rp28.000', 'IBM Plex Mono Medium 14 · harga, jam'],
]
const typeAs = build(
  col({ name: 'Typography', x: 0, y: 1060, w: 1440, bg: 'paper', padding: 64, gap: 32, cornerRadius: 32 }, [
    heading('02 · Foundations', 'Tipografi'),
    T('Instrument Serif untuk suara editorial, DM Sans untuk membaca, IBM Plex Mono untuk label dan angka. Maksimal tiga keluarga, aksen italic hanya di heading.', 'Body/L', 'charcoal', { w: 760, unstyled: true }),
    ...specimens.map(([s, sample, note]) =>
      row({ name: s, gap: 32, sizingH: 'fill', crossAlign: 'center', paddingTop: 20, ...strokeOf(['forest', 0.12]), strokeTopWeight: 1, strokeRightWeight: 0, strokeBottomWeight: 0, strokeLeftWeight: 0 }, [
        col({ w: 300, gap: 4 }, [T(s, 'Label', 'clay', { unstyled: true }), T(note, 'Body/S', 'moss', { fill: true, unstyled: true })]),
        T(sample, s, 'forest', { fill: true, unstyled: true }),
      ]),
    ),
  ]),
)
specimens.forEach(([s], i) => {
  styleIds[s] = S('style.create', { type: 'text', name: s, from: ref(typeAs, [2 + i, 1]), description: specimens[i][2] }, uid('s'))
})
// Now that the styles exist, link the specimens to them.
specimens.forEach(([s], i) => S('style.apply', { ids: [ref(typeAs, [2 + i, 1])], style: s }))

build(
  col({ name: 'Shape, spacing & motion', x: 0, y: 2860, w: 1440, bg: 'paper', padding: 64, gap: 40, cornerRadius: 32 }, [
    heading('03 · Foundations', 'Bentuk, ruang & gerak'),
    row({ gap: 24, crossAlign: 'max' },
      [[999, 'Pill · tombol, badge', 160, 56], [40, '40 · hero, blok kontak', 200, 140], [32, '32 · kartu besar', 180, 140], [28, '28 · tile galeri', 170, 140], [24, '24 · kartu menu', 160, 140]].map(([r, label, w, h]) =>
        col({ gap: 10 }, [rect(w, h, 'linen', { props: { cornerRadius: r } }), T(label, 'Body/S', 'moss')]),
      ),
    ),
    row({ gap: 16, crossAlign: 'max' },
      [[8, 'gap-2'], [12, 'gap-3'], [20, 'gap-5'], [32, 'gap-8'], [56, 'shell · desktop'], [128, 'section · desktop']].map(([s, label]) =>
        col({ gap: 8 }, [rect(s, s, 'clay', { props: { cornerRadius: 4 } }), T(`${s} · ${label}`, 'Body/S', 'moss')]),
      ),
    ),
    T('Grid desktop: 12 kolom, lebar konten 1328 (shell 1440, padding 56), gutter 20–32. Mobile: 375, padding 20, satu kolom (galeri dua kolom).', 'Body/M', 'charcoal', { w: 760 }),
    col({ gap: 10, w: 1000 }, [
      T('Motion spec (GSAP + ScrollTrigger + Lenis)', 'Label', 'forest'),
      ...[
        'reveal up · tilt · clip — masuk saat discroll, diputar ulang tiap lewat (power3.out, 1.2s, stagger 0.1s)',
        'heading — kata demi kata naik (yPercent 60, rotate 4°, stagger 0.07s)',
        'squiggle — garis uap tergambar sendiri (drawSVG 0 → 100%, 1.8s)',
        'stamp — berputar satu putaran sepanjang section (scrub)',
        'rings — lingkaran beriak keluar, lalu "bernapas" mengikuti scroll',
        'marquee — bergerak terus, makin cepat / berbalik arah mengikuti kecepatan scroll',
        'footer wordmark — huruf naik, lalu titik terracotta jatuh (bounce)',
        'prefers-reduced-motion — semua gerak mati, konten langsung tampil',
      ].map((t) => T(`·  ${t}`, 'Body/M', 'charcoal', { fill: true })),
    ]),
  ]),
)

// ================================================================ COMPONENTS
goto('Components')
S('page.setBackground', { color: '#E9E6DD' })
// Dark backdrops so the light-on-dark components stay visible on the sheet.
build({ ...rect(600, 300, 'forest', { name: 'Backdrop · on dark', props: { cornerRadius: 24 } }), x: 960, y: 60 })
build({ ...rect(704, 704, 'forest', { name: 'Backdrop · rings', props: { cornerRadius: 32 } }), x: 0, y: 1140 })

const icons = {
  'arrow-right': 'M5 12h14 M12 5l7 7-7 7',
  'arrow-up-right': 'M7 7h10v10 M7 17L17 7',
  'map-pin': 'M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0Z M15 10a3 3 0 1 1-6 0a3 3 0 1 1 6 0Z',
  clock: 'M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0Z M12 6v6l4 2',
  'message-circle': 'M7.9 20A9 9 0 1 0 4 16.1L2 22Z',
  phone: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z',
  'at-sign': 'M16 12a4 4 0 1 1-8 0a4 4 0 1 1 8 0Z M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-3.92 7.94',
  instagram: 'M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Z M16 12a4 4 0 1 1-8 0a4 4 0 1 1 8 0Z M17.5 6.5h.01',
  menu: 'M4 6h16 M4 12h16 M4 18h16',
  x: 'M18 6L6 18 M6 6l12 12',
}
Object.entries(icons).forEach(([k, d], i) =>
  component(`Icon/${k}`, F({ w: 24, h: 24 }, [
    { ...vec(d, { name: k, props: { strokes: [C.forest], strokeWeight: 1.75, strokeCap: 'round', strokeJoin: 'round', constraints: { horizontal: 'scale', vertical: 'scale' } } }) },
  ]), i * 56, 0),
)

// Buttons: pill, 48 tall, label + trailing arrow, optional leading icon.
const buttonKinds = {
  Solid: { bg: 'clay', fg: 'paper' },
  Outline: { fg: 'forest', ...strokeOf(['forest', 0.3]) },
  Light: { bg: 'paper', fg: 'forest' },
  'Outline light': { fg: 'paper', ...strokeOf(['paper', 0.3]) },
}
Object.entries(buttonKinds).forEach(([k, { fg, ...look }], i) =>
  component(`Button/${k}`, row({ h: 48, padding: [0, 24], gap: 10, crossAlign: 'center', cornerRadius: 999, ...look }, [
    I('Icon/map-pin', { set: { width: 17, height: 17, visible: false }, color: fg, prop: { name: 'Leading icon', type: 'boolean', default: false } }),
    T('Lihat menu', 'Label', fg, { name: 'Label', prop: { name: 'Label', type: 'text' } }),
    I('Icon/arrow-right', { set: { width: 17, height: 17 }, color: fg, prop: { name: 'Arrow', type: 'boolean', default: true } }),
  ]), k === 'Outline light' ? 1000 : i * 220, k === 'Outline light' ? 90 : 80),
)

const sectionLabel = (tone, c) =>
  component(`Section label/${tone}`, row({ gap: 10, crossAlign: 'center' }, [
    T('01', 'Meta', c, { name: 'Index', props: { fontWeight: 500 }, prop: { name: 'Index', type: 'text' } }),
    rect(40, 1, c, { name: 'Rule' }),
    T('Menu', 'Meta', c, { name: 'Title', props: { fontWeight: 500 }, prop: { name: 'Title', type: 'text' } }),
  ]), tone === 'Dark' ? 0 : 1000, 170)
sectionLabel('Dark', 'clay')
sectionLabel('Light', 'clay-soft')

const openBadge = (tone, fg, dot, x) =>
  component(`Open badge/${tone}`, row({ padding: [6, 14], gap: 8, crossAlign: 'center', cornerRadius: 999, ...strokeOf([fg, 0.25]) }, [
    ell(8, 8, dot),
    T('Lagi buka · tutup 22.00', 'Body/S', fg, { name: 'Status', prop: { name: 'Status', type: 'text' } }),
  ]), x, 220)
openBadge('Light', 'paper', 'clay-soft', 1000)
openBadge('Dark', 'forest', 'clay', 0)

const filterPill = (state, x) =>
  component(`Filter pill/${state}`, row({ h: 44, padding: [0, 20], gap: 8, crossAlign: 'center', cornerRadius: 999, ...(state === 'Active' ? { bg: 'forest' } : strokeOf(['forest', 0.25])) }, [
    T('Semua', 'Label', state === 'Active' ? 'paper' : 'forest', { name: 'Label', prop: { name: 'Label', type: 'text' } }),
    T('6', 'Meta', state === 'Active' ? 'clay-soft' : 'moss', { name: 'Count', props: { fontSize: 12, letterSpacing: '0%' }, unstyled: true, prop: { name: 'Count', type: 'text' } }),
  ]), x, 280)
filterPill('Active', 0)
filterPill('Default', 160)

component('Caption pill', row({ padding: [6, 14], gap: 8, crossAlign: 'center', cornerRadius: 999, bg: ['paper', 0.95] }, [
  T('01', 'Mono', 'clay', { name: 'No', props: { fontSize: 12, fontWeight: 400 }, unstyled: true, prop: { name: 'No', type: 'text' } }),
  T('Coffee bar', 'Label', 'forest', { name: 'Caption', props: { fontSize: 14 }, unstyled: true, prop: { name: 'Caption', type: 'text' } }),
]), 340, 280)

component('Menu card', col({ w: 429, cornerRadius: 24, bg: 'paper', clip: true }, [
  F({ name: 'Photo', h: 322, sizingH: 'fill', bg: ['stone', 0.4], clip: true }, [
    row({ name: 'Note', absolute: true, x: 16, y: 16, padding: [4, 12], cornerRadius: 999, bg: ['paper', 0.9] }, [
      T('Signature', 'Label', 'forest', { props: { fontSize: 12 }, unstyled: true, prop: { name: 'Note', type: 'text' } }),
    ]),
  ]),
  col({ name: 'Body', padding: 24, gap: 8, sizingH: 'fill' }, [
    row({ gap: 16, sizingH: 'fill', mainAlign: 'spaceBetween', crossAlign: 'baseline' }, [
      T('House White', 'Display/S', 'forest', { name: 'Name', prop: { name: 'Name', type: 'text' } }),
      T('Rp28.000', 'Mono', 'clay', { name: 'Price', prop: { name: 'Price', type: 'text' } }),
    ]),
    T('Espresso dan susu yang silky, balance buat diminum tiap hari.', 'Body/M', ['charcoal', 0.75], { name: 'Description', fill: true, prop: { name: 'Description', type: 'text' } }),
  ]),
]), 0, 360)

component('Journal card', col({ w: 429, cornerRadius: 32, bg: 'paper', padding: 12 }, [
  F({ name: 'Photo', h: 304, sizingH: 'fill', bg: ['stone', 0.4], cornerRadius: 24, clip: true }),
  col({ name: 'Body', padding: [20, 16, 16, 16], gap: 14, sizingH: 'fill' }, [
    row({ gap: 8, crossAlign: 'center' }, [
      row({ padding: [4, 12], cornerRadius: 999, bg: ['clay', 0.1] }, [T('Ritual', 'Body/S', 'clay', { props: { fontWeight: 500 }, prop: { name: 'Category', type: 'text' } })]),
      T('4 menit baca', 'Body/S', 'moss', { prop: { name: 'Reading time', type: 'text' } }),
    ]),
    T('A Different Way to Start Your Morning', 'Display/S', 'forest', { fill: true, name: 'Title', prop: { name: 'Title', type: 'text' } }),
    T('Soal milih sepuluh menit yang tenang daripada scrolling.', 'Body/M', ['charcoal', 0.75], { fill: true, name: 'Excerpt', prop: { name: 'Excerpt', type: 'text' } }),
    row({ gap: 8, crossAlign: 'center', paddingTop: 8 }, [T('Baca selengkapnya', 'Label', 'forest'), I('Icon/arrow-right', { set: { width: 17, height: 17 } })]),
  ]),
]), 460, 360)

// Ornaments: the brand's own marks.
const stampText = 'A PLACE BETWEEN MOMENTS · '
component('Ornament/Stamp', F({ w: 200, h: 200 }, [
  ell(200, 200, 'clay', { name: 'Disc', x: 0, y: 0 }),
  ell(180, 180, null, { name: 'Ring', x: 10, y: 10, props: { fills: [], ...strokeOf(['paper', 0.35], 1.5), strokeAlign: 'center' } }),
  // Letters set round the disc: each sits at the top of a full-size frame turned about the centre.
  ...[...stampText].map((ch, i) =>
    F({ name: ch.trim() ? ch : '·space', w: 200, h: 200, x: 0, y: 0, rotation: -(i / stampText.length) * 360 }, [
      { ...T(ch, 'Meta', 'paper', { unstyled: true, props: { fontSize: 15, letterSpacing: '0%', textAlign: 'center' }, w: 14 }), x: 93, y: 17 },
    ]),
  ),
  ell(32, 32, 'paper', { name: 'Centre', x: 84, y: 84 }),
]), 0, 900)
component('Ornament/Squiggle', F({ w: 248, h: 40 }, [
  vec('M4 20 C 24 4, 44 36, 64 20 S 104 4, 124 20 S 164 36, 184 20 S 224 4, 244 20', { name: 'Steam', props: { strokes: [C.clay], strokeWeight: 5, strokeCap: 'round', constraints: { horizontal: 'scale', vertical: 'scale' } } }),
]), 240, 900)
component('Ornament/Bean', F({ w: 48, h: 66 }, [
  ell(48, 66, 'clay-soft', { name: 'Bean', x: 0, y: 0, props: { constraints: { horizontal: 'scale', vertical: 'scale' } } }),
  { ...vec('M24 7 C14 25 34 41 24 59', { name: 'Crease', props: { strokes: ['#0000004D'], strokeWeight: 5, strokeCap: 'round', constraints: { horizontal: 'scale', vertical: 'scale' } } }) },
]), 520, 900)
component('Ornament/Sparkle', F({ w: 80, h: 80 }, [
  vec('M40 0 Q45 35 80 40 Q45 45 40 80 Q35 45 0 40 Q35 35 40 0Z', { name: 'Sparkle', props: { fills: [C.clay], constraints: { horizontal: 'scale', vertical: 'scale' } } }),
]), 600, 900)
const ringsK = 704 / 900
component('Ornament/Rings', F({ w: 704, h: 704 }, [
  ...[110, 190, 270, 350, 430].map((r) => ell(2 * r * ringsK, 2 * r * ringsK, null, { name: `Ring ${r}`, x: 352 - r * ringsK, y: 352 - r * ringsK, props: { fills: [], ...strokeOf(['paper', 0.07], 34 * ringsK), strokeAlign: 'center', constraints: { horizontal: 'scale', vertical: 'scale' } } })),
  ell(92 * ringsK, 92 * ringsK, 'clay', { name: 'Pause', x: 352 - 46 * ringsK, y: 352 - 46 * ringsK, props: { constraints: { horizontal: 'scale', vertical: 'scale' } } }),
]), 0, 1140)
component('Wordmark', row({ gap: 1, crossAlign: 'max' }, [
  T('morrow', 'Display/S', 'paper', { unstyled: true, props: { fontSize: 32, lineHeight: '100%', letterSpacing: '-3.5%' } }),
  col({ name: 'Dot', paddingBottom: 6 }, [ell(4.8, 4.8, 'clay')]),
]), 1240, 170)

// Component sheet labels
build({ ...T('Komponen — dibangun dari token di halaman Foundations. Semua instance di halaman Website terhubung ke sini.', 'Body/M', 'moss', { w: 1000 }), x: 0, y: -60 })

// ================================================================ WEBSITE SECTIONS
const menu = [
  ['House White', 'Rp28.000', 'Espresso dan susu yang silky, balance buat diminum tiap hari.', 'houseWhite', 'Hot / iced'],
  ['Brown Sugar Cloud', 'Rp30.000', 'Espresso yang smooth, fresh milk, dan gula aren asli Indonesia.', 'brownSugar', 'Signature'],
  ['After Hours Latte', 'Rp32.000', 'Profil espresso yang lebih deep, ketemu susu yang creamy.', 'afterHours', 'Darker roast'],
  ['Slow Brew', 'Rp27.000', 'Kopi seduh manual dengan karakter yang clean dan delicate.', 'slowBrew', 'Single origin'],
  ['Matcha Chapter', 'Rp32.000', 'Matcha yang earthy, di-balance sama susu yang lembut.', 'matcha', 'Hot / iced'],
  ['Cocoa Notes', 'Rp29.000', 'Cokelat yang rich dengan finish yang lembut dan nyaman.', 'cocoa', 'Comfort drink'],
]
const gallery = [['bar', 'Coffee bar'], ['communal', 'Meja panjang'], ['reading', 'Pojok baca'], ['prep', 'Slow preparation'], ['interior', 'Morning light'], ['workspace', 'Meja buat sore hari']]
const pillars = [
  ['Seduh.', 'The Ritual', 'Hal kecil yang bikin hari biasa terasa sedikit beda.', 'ritual', 'forest', 'paper', 'clay-soft'],
  ['Singgah.', 'The People', 'Tempat ketemunya banyak kepala, cerita, dan ide yang beda-beda.', 'people', 'clay', 'paper', ['paper', 0.8]],
  ['Stay.', 'The Pause', 'Tarik napas dulu. Stay a little longer, nggak usah buru-buru.', 'pause', 'stone', 'forest', 'clay-deep'],
]
const articles = [
  ['Ritual', '4 menit baca', 'A Different Way to Start Your Morning', 'Soal milih sepuluh menit yang tenang daripada scrolling, dan apa jadinya secangkir kopi kalau kita benar-benar memperhatikannya.', 'morning'],
  ['Craft', '6 menit baca', 'Understanding the Art of Slow Brewing', 'Pour-over itu bukan soal alat, tapi soal sabar. Panduan singkat tentang apa yang sebenarnya terjadi di dalam filter.', 'brewing'],
  ['Culture', '5 menit baca', 'A Space for Creative Minds', 'Kenapa ide yang belum selesai butuh tempat, dan apa yang kami pelajari dari orang-orang di meja panjang.', 'creative'],
]
const hours = [['Senin – Jumat', '08.00 – 22.00'], ['Sabtu – Minggu', '08.00 – 23.00']]
const nav = ['Menu', 'Space', 'Notes', 'Cerita', 'Kunjungi']

function page(bp) {
  const { m, W, pad } = bp
  const CW = W - 2 * pad
  const H1 = m ? 'Mobile/Display XL' : 'Display/XL'
  const H2 = m ? 'Mobile/Display L' : 'Display/L'
  const secPad = m ? [96, pad] : [128, pad]
  const cols3 = (gap) => (m ? CW : (CW - 2 * gap) / 3)
  const h2 = (text, part, color, accent, w) => T(text, H2, color, { ranges: [em(text, part, accent)], ...(m ? { fill: true } : { w }) })
  const intro = (text, color, w = 576) => T(text, 'Body/L', color, m ? { fill: true } : { w })
  const label = (tone, idx, title) => I(`Section label/${tone}`, { props: { Index: idx, Title: title } })
  const head = (left, right) =>
    m ? col({ gap: 24, sizingH: 'fill' }, [left, right]) : row({ sizingH: 'fill', mainAlign: 'spaceBetween', crossAlign: 'max', gap: 32 }, [left, right])

  const nav_ = row({ name: 'Navbar', absolute: true, x: 0, y: 0, w: W, h: 72, padding: [0, pad], mainAlign: 'spaceBetween', crossAlign: 'center' }, [
    I('Wordmark'),
    !m && row({ name: 'Links', gap: 4 }, nav.map((l) => row({ padding: [8, 16], cornerRadius: 999 }, [T(l, 'Body/M', 'paper', { props: { fontSize: 15, lineHeight: '120%' }, unstyled: true })]))),
    m ? I('Icon/menu', { color: 'paper' }) : row({ name: 'CTA', h: 44, padding: [0, 20], cornerRadius: 999, bg: 'clay', crossAlign: 'center' }, [T('Find your place', 'Label', 'paper')]),
  ])

  const hero = col({ name: '00 · Hero', bg: 'forest', padding: m ? [72, 8, 8, 8] : [72, 12, 12, 12], sizingH: 'fill' }, [
    col({ name: 'Window', h: m ? 728 : 820, sizingH: 'fill', cornerRadius: m ? 32 : 40, clip: true, bg: 'charcoal', mainAlign: 'max', padding: m ? [24, 24, 32, 24] : 56 }, [
      rect(W - (m ? 16 : 24), m ? 728 : 820, null, { name: 'Photo · Bibi Pace', props: { absolute: true, x: 0, y: 0 } }),
      rect(W, m ? 728 : 820, null, { name: 'Shade ↑', props: { absolute: true, x: 0, y: 0, fills: [{ type: 'linearGradient', stops: [hexA('charcoal', 0.95), hexA('charcoal', 0.5), hexA('charcoal', 0.15)], from: [0.5, 1], to: [0.5, 0] }] } }),
      rect(W, m ? 728 : 820, null, { name: 'Shade →', props: { absolute: true, x: 0, y: 0, fills: [{ type: 'linearGradient', stops: [hexA('charcoal', 0.75), hexA('charcoal', 0.25), hexA('charcoal', 0)], from: [0, 0.5], to: [1, 0.5] }] } }),
      (m ? col : row)({ name: 'Content', sizingH: 'fill', mainAlign: 'spaceBetween', crossAlign: m ? 'min' : 'max', gap: 32 }, [
        col({ name: 'Copy', gap: 24, ...(m ? { sizingH: 'fill' } : { w: 880 }) }, [
          I('Open badge/Light'),
          T('Seduh. Singgah. Stay.', H1, 'paper', { name: 'H1', ranges: [em('Seduh. Singgah. Stay.', 'Stay.', 'clay-soft')], ...(m ? { fill: true } : { w: 880 }) }),
          T('Kopi yang diseduh pelan, tempat yang bikin betah, dan ruang buat semua hal in between.', 'Body/L', ['paper', 0.9], { ranges: [{ start: 76, end: 86, fontStyle: 'Italic' }], ...(m ? { fill: true } : { w: 512 }) }),
          row({ gap: 12, paddingTop: 8, wrap: true, sizingH: m ? 'fill' : 'hug' }, [
            I('Button/Solid', { props: { Label: 'Lihat menu' } }),
            I('Button/Outline light', { props: { Label: 'Petunjuk arah', 'Leading icon': true, Arrow: false } }),
          ]),
        ]),
        !m && col({ name: 'Mampir hari ini', w: 400, padding: 24, cornerRadius: 24, bg: 'paper', gap: 12 }, [
          T('Mampir hari ini', 'Meta', 'clay', { props: { fontWeight: 500 } }),
          T('A place between moments.', 'Display/S', 'forest', { fill: true }),
          col({ gap: 6, sizingH: 'fill', paddingTop: 16, ...strokeOf(['forest', 0.15]), strokeTopWeight: 1, strokeRightWeight: 0, strokeBottomWeight: 0, strokeLeftWeight: 0 },
            hours.map(([d, t]) => row({ sizingH: 'fill', mainAlign: 'spaceBetween' }, [T(d, 'Body/S', 'forest'), T(t, 'Mono', 'forest', { props: { fontWeight: 400 } })]))),
          T('Jl. Diponegoro No. 25, Serang', 'Body/S', 'moss'),
        ]),
      ]),
      row({ name: 'Credit', absolute: true, x: 0, y: 0, w: W - (m ? 16 : 24), padding: m ? 20 : 32, mainAlign: 'max' }, [
        row({ padding: [4, 12], cornerRadius: 999, bg: ['charcoal', 0.4] }, [T('Foto: Bibi Pace', 'Body/S', ['paper', 0.8], { props: { fontSize: 12 } })]),
      ]),
    ]),
  ])
  hero.children[0].children[0]._img = 'bar'

  const marqueeItems = [...menu.map((x) => x[0]), 'Slow mornings', 'Unfinished ideas']
  const marquee = row({ name: '00 · Marquee', bg: 'clay', padding: [14, 0], sizingH: 'fill', clip: true }, [
    row({ gap: 32, crossAlign: 'center', paddingLeft: 32 }, [...marqueeItems, ...marqueeItems].flatMap((t) => [
      T(t, 'Quote', 'paper', { props: { fontSize: 24, lineHeight: '130%' }, unstyled: true }), ell(8, 8, ['paper', 0.7]),
    ])),
  ])

  const menuSec = col({ name: '01 · Menu', bg: 'linen', padding: secPad, gap: m ? 48 : 64, sizingH: 'fill', clip: true }, [
    I('Ornament/Sparkle', { set: { absolute: true, x: W * 0.94 - (m ? 40 : 56), y: 64, opacity: 0.8 }, scale: m ? 0.5 : 0.7 }),
    head(
      col({ gap: 18, ...(m ? { sizingH: 'fill' } : {}) }, [
        label('Dark', '01', 'Menu'),
        h2('Good things, made thoughtfully.', 'made thoughtfully.', 'forest', 'clay', 860),
        I('Ornament/Squiggle', { scale: m ? 0.645 : 0.839 }),
        intro('Kopi dan minuman favorit yang dibuat dengan teliti, buat nemenin ritual harianmu.', ['charcoal', 0.8]),
      ]),
      row({ gap: 8, wrap: true, crossGap: 8, ...(m ? { sizingH: 'fill' } : {}) }, [
        I('Filter pill/Active', { props: { Label: 'Semua', Count: '6' } }),
        I('Filter pill/Default', { props: { Label: 'Coffee', Count: '4' } }),
        I('Filter pill/Default', { props: { Label: 'Non-coffee', Count: '2' } }),
      ]),
    ),
    row({ name: 'Grid', sizingH: 'fill', gap: m ? 16 : 20, crossGap: m ? 16 : 20, wrap: true },
      menu.map(([Name, Price, Description, img, Note]) =>
        I('Menu card', { props: { Name, Price, Description, Note }, img, set: { width: cols3(20) }, child: { height: Math.round(cols3(20) * 0.75) } }))),
    (m ? col : row)({ name: 'Menu lengkap', sizingH: 'fill', padding: m ? 24 : [24, 32], gap: 20, cornerRadius: 24, bg: 'paper', mainAlign: 'spaceBetween', crossAlign: m ? 'min' : 'center' }, [
      T('Harga dalam Rupiah. Semua minuman bisa hot or iced, tinggal bilang aja.', 'Body/M', ['charcoal', 0.8], { ranges: [{ start: 40, end: 51, fontFamily: serif, fontSize: 19, textFills: [C.forest] }], ...(m ? { fill: true } : {}) }),
      I('Button/Outline', { props: { Label: 'Lihat menu lengkap' } }),
    ]),
  ])

  // Bento: 12 columns on desktop, 2 on mobile.
  const g = m ? 12 : 20
  const cw = (CW - 11 * 20) / 12, span = (k) => k * cw + (k - 1) * 20, at = (k) => k * (cw + 20)
  const half = (CW - g) / 2
  const tiles = m
    ? [[0, 0, CW, CW * 0.75], [0, CW * 0.75 + g, half, half * 4 / 3], [half + g, CW * 0.75 + g, half, half * 4 / 3], [0, CW * 0.75 + half * 4 / 3 + 2 * g, half, half * 4 / 3], [half + g, CW * 0.75 + half * 4 / 3 + 2 * g, half, half * 4 / 3], [0, CW * 0.75 + half * 8 / 3 + 3 * g, CW, CW / 1.5]]
    : [[0, 0, span(7), 628], [at(7), 0, span(5), 304], [at(7), 324, span(5), 304], [0, 648, span(4), 304], [at(4), 648, span(4), 304], [at(8), 648, span(4), 304]]
  const bentoH = Math.max(...tiles.map(([, y, , h]) => y + h))
  const space = col({ name: '02 · Space', bg: 'forest', padding: secPad, gap: m ? 48 : 64, sizingH: 'fill', clip: true }, [
    I('Ornament/Rings', { set: { absolute: true, x: W - (m ? 300 : 576), y: m ? -380 : -224 }, scale: m ? 544 / 704 : 1 }),
    head(
      col({ gap: 20, ...(m ? { sizingH: 'fill' } : {}) }, [label('Light', '02', 'Space'), h2('Room for ideas, space to breathe.', 'space to breathe.', 'paper', 'clay-soft', 860)]),
      T('Buat kerja, ketemu teman, bikin sesuatu, atau sekadar menikmati momen. Tap fotonya buat lihat lebih dekat.', 'Body/L', ['paper', 0.8], m ? { fill: true } : { w: 384 }),
    ),
    F({ name: 'Bento', w: CW, h: Math.round(bentoH) }, tiles.map(([x, y, w, h], i) => {
      const t = col({ name: gallery[i][1], absolute: true, x: Math.round(x), y: Math.round(y), w: Math.round(w), h: Math.round(h), cornerRadius: 28, clip: true, bg: 'charcoal', padding: 12, mainAlign: 'max' }, [
        I('Caption pill', { props: { No: `0${i + 1}`, Caption: gallery[i][1] } }),
      ])
      t._img = gallery[i][0]
      return t
    })),
  ])

  const c12 = (CW - 11 * 32) / 12
  const introSec = col({ name: '03 · Cerita', bg: 'paper', padding: secPad, gap: m ? 80 : 112, sizingH: 'fill', clip: true }, [
    I('Ornament/Bean', { set: { absolute: true, x: m ? 8 : 16, y: m ? 820 : 900, rotation: 25 }, scale: m ? 0.75 : 1 }),
    I('Ornament/Bean', { set: { absolute: true, x: W - (m ? 28 : 48), y: m ? 760 : 850, rotation: -30, opacity: 0.9 }, scale: m ? 0.583 : 0.833, child: { fills: [C.stone] } }),
    !m && I('Ornament/Sparkle', { set: { absolute: true, x: W * 0.46, y: 880 }, scale: 0.4 }),
    (m ? col : row)({ sizingH: 'fill', mainAlign: 'spaceBetween', crossAlign: m ? 'min' : 'center', gap: 40 }, [
      col({ gap: 20, ...(m ? { sizingH: 'fill' } : { w: 6 * c12 + 5 * 32 }) }, [
        label('Dark', '03', 'Cerita'),
        h2('Not just another coffee stop.', 'coffee stop.', 'forest', 'clay', 6 * c12 + 5 * 32),
        intro('MORROW itu tempat buat curious minds, pagi yang pelan, ide yang belum selesai, dan obrolan yang ternyata lebih panjang dari rencana.', ['charcoal', 0.85]),
        col({ paddingTop: 12, ...(m ? { sizingH: 'fill' } : {}) }, [T('“Somewhere between the first sip and the last conversation, selalu ada ruang buat nemu hal baru.”', 'Quote', 'forest', m ? { fill: true, props: { fontSize: 24 } } : { w: 512 })]),
      ]),
      col({ name: 'Figure', gap: 12, clip: false, ...(m ? { sizingH: 'fill' } : { w: 5 * c12 + 4 * 32 }) }, [
        F({ name: 'Photo · Goran Ivos', h: Math.round((m ? CW : 5 * c12 + 128) * 1.25), sizingH: 'fill', cornerRadius: 32, clip: true, bg: 'linen', img: 'idea' }),
        row({ sizingH: 'fill', mainAlign: 'spaceBetween' }, [T('Meja nomor empat, pagi-pagi.', 'Body/S', 'moss'), T('Foto: Goran Ivos', 'Body/S', 'moss')]),
        I('Ornament/Stamp', { set: { absolute: true, x: m ? -8 : -40, y: m ? -28 : -40 }, scale: m ? 0.48 : 0.72 }),
      ]),
    ]),
    (m ? col : row)({ name: 'Pillars', sizingH: 'fill', gap: m ? 16 : 20 }, pillars.map(([word, title, text, img, bg, fg, accent], i) =>
      col({ name: title, cornerRadius: 32, padding: 12, bg, ...(m ? { sizingH: 'fill' } : { w: cols3(20), sizingV: 'fill' }) }, [
        F({ name: 'Photo', h: Math.round((cols3(20) - 24) * 0.75), sizingH: 'fill', cornerRadius: 24, clip: true, bg: ['charcoal', 0.2], img }),
        col({ padding: m ? [24, 16, 16, 16] : [28, 20, 20, 20], gap: 12, sizingH: 'fill' }, [
          T(`0${i + 1} · ${title}`, 'Meta', accent, { props: { fontWeight: 500 } }),
          T(word, 'Display/M', fg, { props: { fontStyle: 'Italic' } }),
          T(text, 'Body/M', fg, { fill: true, props: { opacity: 0.9 } }),
        ]),
      ]))),
  ])

  const journal = col({ name: '04 · Morrow Notes', bg: 'linen', padding: secPad, gap: m ? 48 : 64, sizingH: 'fill' }, [
    head(
      col({ gap: 20, ...(m ? { sizingH: 'fill' } : {}) }, [label('Dark', '04', 'Morrow Notes'), h2('Thoughts worth keeping.', 'worth keeping.', 'forest', 'clay', 860)]),
      T('Catatan kecil, cerita soal kopi, dan hal-hal yang bikin kami penasaran.', 'Body/L', ['charcoal', 0.8], m ? { fill: true } : { w: 384 }),
    ),
    col({ gap: 24, sizingH: 'fill' }, [
      (m ? col : row)({ sizingH: 'fill', gap: m ? 16 : 20 }, articles.map(([Category, time, Title, Excerpt, img]) =>
        I('Journal card', { props: { Category, 'Reading time': time, Title, Excerpt }, img, set: { width: cols3(20) }, child: { height: Math.round((cols3(20) - 24) * 0.75) } }))),
      T('Contoh tulisan editorial untuk brand fiktif.', 'Body/S', 'moss'),
    ]),
  ])

  const card = (title, icon, body) =>
    col({ name: title, padding: 24, gap: 12, cornerRadius: 24, bg: 'linen', sizingH: 'fill' }, [
      row({ gap: 10, crossAlign: 'center' }, [I(`Icon/${icon}`, { set: { width: 18, height: 18 }, color: 'clay' }), T(title, 'Body/S', 'clay', { props: { fontWeight: 500 } })]),
      ...body,
    ])
  const contactRow = (icon, text) => row({ gap: 10, crossAlign: 'center', h: 44 }, [I(`Icon/${icon}`, { set: { width: 18, height: 18 } }), T(text, 'Body/M', 'forest')])
  const visit = col({ name: '05 · Kunjungi', bg: 'paper', padding: secPad, gap: m ? 48 : 64, sizingH: 'fill' }, [
    col({ gap: 20, sizingH: 'fill' }, [
      label('Dark', '05', 'Kunjungi'),
      h2('We’ll leave a seat for you.', 'seat for you.', 'forest', 'clay', 1000),
      intro('Mampir buat ngopi, stay buat ngobrol. Kami ada di tengah kota Serang.', ['charcoal', 0.8]),
    ]),
    (m ? col : row)({ sizingH: 'fill', gap: m ? 16 : 20 }, [
      col({ name: 'Info', gap: m ? 16 : 20, ...(m ? { sizingH: 'fill' } : { w: span(5) }) }, [
        card('Alamat', 'map-pin', [
          T('Jl. Diponegoro No. 25\nSerang, Banten', 'Body/L', 'forest', { props: { lineHeight: '135%' } }),
          col({ paddingTop: 8 }, [I('Button/Solid', { props: { Label: 'Petunjuk arah' }, swap: [2, 'Icon/arrow-up-right'] })]),
        ]),
        card('Jam buka', 'clock', [
          I('Open badge/Dark'),
          col({ gap: 6, sizingH: 'fill', paddingTop: 4 }, hours.map(([d, t]) => row({ sizingH: 'fill', mainAlign: 'spaceBetween' }, [T(d, 'Body/M', 'forest'), T(t, 'Mono', 'forest', { props: { fontWeight: 400 } })]))),
        ]),
        card('Say hello', 'message-circle', [contactRow('message-circle', 'Chat via WhatsApp'), contactRow('phone', '+62 812-3456-7890'), contactRow('at-sign', '@morrow.coffee')]),
      ]),
      F({ name: 'Map · Google Maps embed', ...(m ? { h: 384, sizingH: 'fill' } : { sizingH: 'fill', sizingV: 'fill', minHeight: 576 }), cornerRadius: 32, clip: true, bg: 'linen' }, [
        ...[[0, 0.3, 1, 0.42], [0, 0.72, 1, 0.6], [0.18, 0, 0.3, 1], [0.62, 0, 0.7, 1], [0, 0.05, 1, 0.95]].map(([x1, y1, x2, y2], i) =>
          vec(`M${x1 * (m ? CW : span(7))} ${y1 * (m ? 384 : 700)} L${x2 * (m ? CW : span(7))} ${y2 * (m ? 384 : 700)}`, { name: `Street ${i + 1}`, props: { strokes: [C.paper], strokeWeight: i === 4 ? 22 : 12 } })),
        col({ name: 'Pin', absolute: true, x: (m ? CW : span(7)) / 2 - 28, y: (m ? 384 : 700) / 2 - 28, w: 56, h: 56, cornerRadius: 999, bg: 'clay', mainAlign: 'center', crossAlign: 'center', effects: [{ type: 'dropShadow', color: '#25292333', offset: [0, 8], radius: 24 }] }, [
          I('Icon/map-pin', { set: { width: 24, height: 24 }, color: 'paper' }),
        ]),
        row({ name: 'Embed note', absolute: true, x: 20, y: (m ? 384 : 700) - 64, padding: [8, 14], cornerRadius: 999, bg: ['paper', 0.95], gap: 8 }, [
          T('Google Maps embed', 'Meta', 'clay', { props: { fontWeight: 500 } }), T('Jl. Diponegoro No. 25, Serang', 'Body/S', 'forest'),
        ]),
      ]),
    ]),
    T('Data demo. MORROW adalah konsep fiktif untuk portfolio. Alamat, jam buka, nomor telepon, dan akun sosialnya placeholder — bukan kafe yang benar-benar beroperasi.', 'Body/S', 'moss', { ranges: [{ start: 0, end: 10, fontWeight: 500, textFills: [C.forest] }], ...(m ? { fill: true } : { w: 672 }) }),
  ])

  const bw = CW - (m ? 24 : 40)
  const contactCols = (bw - 11 * 32) / 12
  const contact = col({ name: '06 · Kontak', bg: 'paper', padding: m ? [0, pad, 96, pad] : [0, pad, 128, pad], sizingH: 'fill' }, [
    (m ? col : row)({ name: 'Block', sizingH: 'fill', cornerRadius: m ? 32 : 40, bg: 'clay', padding: m ? 12 : 20, gap: m ? 40 : 32, crossAlign: m ? 'min' : 'center', clip: true }, [
      I('Ornament/Rings', { set: { absolute: true, x: -352, y: -352 } }),
      col({ gap: 24, padding: m ? [32, 16, 0, 16] : 56, ...(m ? { sizingH: 'fill' } : { w: 7 * contactCols + 6 * 32 }) }, [
        T('Make room for something good.', H2, 'paper', { unstyled: true, ranges: [em('Make room for something good.', 'for something good.', 'linen')], props: { fontSize: m ? 48 : 104 }, ...(m ? { fill: true } : { w: 7 * contactCols + 6 * 32 - 112 }) }),
        T('Kopi favoritmu berikutnya mungkin lebih dekat dari yang kamu kira.', 'Body/L', ['paper', 0.9], m ? { fill: true } : { w: 448 }),
        row({ gap: 12, paddingTop: 12, wrap: true, crossGap: 12 }, [
          I('Button/Light', { props: { Label: 'Petunjuk arah', 'Leading icon': true, Arrow: false } }),
          I('Button/Outline light', { props: { Label: 'Say hello' }, swap: [2, 'Icon/arrow-up-right'] }),
        ]),
      ]),
      col({ name: 'Photo · Ronnarit Jirathanyakorn', h: Math.round((m ? bw : 5 * contactCols + 128) * (m ? 1.25 : 4 / 3)), ...(m ? { sizingH: 'fill' } : { w: 5 * contactCols + 128 }), cornerRadius: 32, clip: true, bg: 'clay-deep', img: 'closing', padding: 12, mainAlign: 'max', crossAlign: 'max' }, [
        row({ padding: [6, 14], cornerRadius: 999, bg: ['paper', 0.95] }, [T('Foto: Ronnarit Jirathanyakorn', 'Body/S', 'forest')]),
      ]),
    ]),
  ])

  const listCol = (title, items, w) => col({ gap: 16, ...(m ? { sizingH: 'fill' } : { w }) }, [T(title, 'Meta', 'clay-soft'), col({ gap: 8 }, items.map((t) => T(t, 'Body/M', 'stone')))])
  const footer = col({ name: '07 · Footer', bg: 'forest', cornerRadius: [40, 40, 0, 0], padding: [80, pad, 0, pad], sizingH: 'fill', clip: true }, [
    (m ? col : row)({ name: 'Columns', sizingH: 'fill', gap: m ? 48 : 32 }, [
      col({ ...(m ? { sizingH: 'fill' } : { w: 4 * c12 + 4 * 32 + c12 }) }, [T('Coffee, culture, and everything in between.', 'Display/S', 'paper', { unstyled: true, props: { fontSize: m ? 30 : 36, lineHeight: '120%' }, ...(m ? { fill: true } : { w: 421 }) })]),
      (m ? row : (o, c) => F({ name: 'Lists', layout: 'horizontal', gap: 32, ...o }, c))({ gap: 32, ...(m ? { sizingH: 'fill' } : {}) }, [
        listCol('Jelajahi', nav, m ? undefined : 2 * c12 + 32),
        listCol('Ikuti', ['Instagram', 'WhatsApp', 'Petunjuk arah'], m ? undefined : 2 * c12 + 32),
      ]),
      col({ gap: 16, ...(m ? { sizingH: 'fill' } : { w: 3 * c12 + 2 * 32 }) }, [
        T('Kunjungi', 'Meta', 'clay-soft'),
        T('Jl. Diponegoro No. 25, Serang, Banten, Indonesia', 'Body/M', 'stone', { fill: true }),
        col({ gap: 4, sizingH: 'fill' }, hours.map(([d, t]) => row({ sizingH: 'fill', mainAlign: 'spaceBetween' }, [T(d, 'Body/S', 'stone'), T(t, 'Mono', 'stone', { props: { fontWeight: 400 } })]))),
      ]),
    ]),
    row({ name: 'Wordmark', gap: m ? 1 : 4, crossAlign: 'max', paddingTop: m ? 64 : 96 }, [
      T('morrow', 'Display/XL', 'paper', { unstyled: true, props: { fontSize: m ? 120 : 470, lineHeight: '80%', letterSpacing: '-3.5%' } }),
      col({ name: 'Dot', paddingBottom: m ? 8 : 30 }, [ell(m ? 18 : 70, m ? 18 : 70, 'clay')]),
    ]),
    (m ? col : row)({ name: 'Bottom bar', sizingH: 'fill', padding: [32, 0], gap: 24, mainAlign: 'spaceBetween', crossAlign: m ? 'min' : 'min', ...strokeOf(['paper', 0.15]), strokeTopWeight: 1, strokeRightWeight: 0, strokeBottomWeight: 0, strokeLeftWeight: 0 }, [
      T('Stay curious. Stay awhile.', 'Quote', 'paper', { props: { fontSize: 20 } }),
      T('Kredit foto ↓', 'Meta', 'stone'),
      col({ gap: 8, crossAlign: m ? 'min' : 'max' }, [
        row({ gap: 8, crossAlign: 'center' }, [
          T('Brewed & built by', 'Body/S', 'stone'),
          row({ name: 'Latief · Instagram', gap: 6, crossAlign: 'center' }, [T('Latief', 'Quote', 'paper', { props: { fontSize: 20 } }), I('Icon/instagram', { set: { width: 16, height: 16 }, color: 'paper' })]),
          ell(4, 4, 'clay-soft'),
          T('© 2026', 'Body/S', 'stone'),
        ]),
        T('MORROW · Konsep portfolio fiktif', 'Meta', 'stone'),
      ]),
    ]),
  ])

  return col({ name: m ? 'MORROW — Mobile 375' : 'MORROW — Desktop 1440', w: W, bg: 'paper', x: 0, y: 0 }, [hero, marquee, menuSec, space, introSec, journal, visit, contact, footer, nav_])
}

goto('Website — Desktop')
S('page.setBackground', { color: '#D9D6CC' })
build(page({ m: false, W: 1440, pad: 56 }))

goto('Website — Mobile')
S('page.setBackground', { color: '#D9D6CC' })
build(page({ m: true, W: 375, pad: 20 }))

// ================================================================ COVER
goto('Cover')
S('page.setBackground', { color: '#252923' })
build(col({ name: 'Cover', x: 0, y: 0, w: 1600, h: 960, bg: 'forest', padding: 96, mainAlign: 'spaceBetween', clip: true }, [
  I('Ornament/Rings', { set: { absolute: true, x: 1100, y: -200 }, scale: 900 / 704 }),
  row({ sizingH: 'fill', mainAlign: 'spaceBetween', crossAlign: 'center' }, [
    T('MORROW · Website design', 'Meta', 'clay-soft', { props: { fontWeight: 500, fontSize: 14 }, unstyled: true }),
    T('v1.0 · Desember 2026', 'Meta', 'stone', { props: { fontSize: 14 }, unstyled: true }),
  ]),
  col({ gap: 32 }, [
    row({ gap: 6, crossAlign: 'max' }, [
      T('morrow', 'Display/XL', 'paper', { unstyled: true, props: { fontSize: 300, lineHeight: '80%', letterSpacing: '-3.5%' } }),
      col({ name: 'Dot', paddingBottom: 20 }, [ell(45, 45, 'clay')]),
    ]),
    T('A place between moments. Specialty coffee & creative space — landing page satu halaman, dirancang dulu di sini sebelum dibangun dengan React, Tailwind, GSAP dan Lenis.', 'Body/L', ['paper', 0.85], { w: 720, unstyled: true, props: { fontSize: 22 } }),
  ]),
  row({ gap: 48 }, [
    ...[['Halaman', 'Foundations · Components · Desktop · Mobile'], ['Desain & build', 'Latief'], ['Status', 'Konsep portfolio fiktif — bukan kafe sungguhan']].map(([k, v]) =>
      col({ gap: 8 }, [T(k, 'Meta', 'clay-soft'), T(v, 'Body/M', 'paper')])),
  ]),
]))
S('page.setOpening', {})

fs.writeFileSync(`${DIR}/morrow.script.json`, JSON.stringify(steps, null, 1))
console.log(`${steps.length} steps`)
if (!process.argv.includes('--dry'))
  execFileSync(CLI, ['run', `${DIR}/morrow.script.json`, '--out', `${DIR}/morrow.figcraft`], { stdio: ['ignore', fs.openSync(`${DIR}/morrow.log`, 'w'), 'inherit'] })
