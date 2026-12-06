// Writes the server-rendered app into dist/index.html so crawlers and link
// previews get real content without running JavaScript. The client still
// mounts with createRoot, which replaces this markup on load.
import { readFile, writeFile, rm } from 'node:fs/promises'

const { render } = await import('../dist-ssr/entry-server.js')
const file = new URL('../dist/index.html', import.meta.url)
const page = await readFile(file, 'utf8')
const marker = '<div id="root"></div>'
if (!page.includes(marker)) throw new Error('prerender: #root marker not found in dist/index.html')
await writeFile(file, page.replace(marker, `<div id="root">${render()}</div>`))
await rm(new URL('../dist-ssr', import.meta.url), { recursive: true, force: true })
console.log('prerender: dist/index.html filled')
