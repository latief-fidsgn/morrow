// Build the real MORROW site into public/site and inject the virtual clock before any other script.
import { execSync } from 'node:child_process'
import { copyFileSync, readFileSync, writeFileSync } from 'node:fs'
const out = 'promo/remotion/public/site'
execSync(`npx vite build --base ./ --outDir ${out} --emptyOutDir`, { cwd: '../..', stdio: 'inherit' })
copyFileSync('scripts/clock.js', 'public/site/clock.js')
const f = 'public/site/index.html'
writeFileSync(f, readFileSync(f, 'utf8').replace('<head>', '<head>\n    <script src="./clock.js"></script>'))
