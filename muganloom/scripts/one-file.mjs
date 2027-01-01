// Packs dist-preview into one HTML file that opens without a server: npm run build:one-file
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { build } from 'vite';

await build({ mode: 'preview', logLevel: 'warn', build: { outDir: 'dist-preview', minify: true, assetsInlineLimit: 1e6, rollupOptions: { output: { codeSplitting: false, entryFileNames: 'assets/[name].js', assetFileNames: 'assets/[name][extname]' } } } });

const types = { webp: 'image/webp', svg: 'image/svg+xml' };
const assets = {};
for (const file of readdirSync('dist-preview', { recursive: true, withFileTypes: true })) {
  if (!file.isFile() || !/^(webp|svg)$/.test(file.name.split('.').pop())) continue;
  const path = `${file.parentPath}/${file.name}`.replaceAll('\\', '/');
  assets[path.replace('dist-preview/', '')] = `data:${types[file.name.split('.').pop()]};base64,${readFileSync(path).toString('base64')}`;
}
const js = readFileSync('dist-preview/assets/index.js', 'utf8').replaceAll('</script', '<\\/script');
const css = readFileSync('dist-preview/assets/index.css', 'utf8');
const html = readFileSync('dist-preview/index.html', 'utf8')
  .replace(/\s*<script type="module"[^>]*><\/script>/, '')
  .replace(/\s*<link rel="stylesheet"[^>]*href="\.\/assets[^>]*>/, () => `\n<style>${css}</style>`)
  .replace(/\s*<link rel="(?:icon|apple-touch-icon|manifest)"[^>]*>/g, '')
  .replace('</title>', () => `</title>\n<link rel="icon" href="${assets['favicon.svg']}">`)
  .replace('</body>', () => `<script>window.__assets=${JSON.stringify(assets)}</script>\n<script type="module">${js}</script>\n</body>`);
writeFileSync('Muga-and-Loom-preview.html', html);
