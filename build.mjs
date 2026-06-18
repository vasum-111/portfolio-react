import * as esbuild from './node_modules/esbuild/lib/main.js';
import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const ROOT = path.dirname(__filename);
const DIST = ROOT + '/dist';
fs.mkdirSync(DIST, { recursive: true });

console.log('1/3 Bundling JS...');
await esbuild.build({
  entryPoints: [ROOT + '/src/main.jsx'],
  bundle: true,
  outfile: DIST + '/bundle.js',
  format: 'iife',
  jsx: 'automatic',
  jsxImportSource: 'react',
  minify: true,
  target: ['es2020'],
  conditions: ['require', 'browser', 'default'],
  mainFields: ['browser', 'main'],
  define: { 'process.env.NODE_ENV': '"production"' },
  loader: { '.jsx': 'jsx', '.js': 'jsx' },
  resolveExtensions: ['.jsx', '.js', '.mjs'],
  nodePaths: [ROOT + '/node_modules'],
  logLevel: 'error',
});
console.log('   JS OK (' + (fs.statSync(DIST+'/bundle.js').size/1024).toFixed(0) + ' KB)');

console.log('2/3 Building Tailwind CSS...');
execSync(
  `node "${ROOT}/node_modules/tailwindcss/lib/cli.js" -i "${ROOT}/src/index.css" -o "${DIST}/style.css" --minify`,
  { stdio: 'pipe', cwd: ROOT }
);
console.log('   CSS OK (' + (fs.statSync(DIST+'/style.css').size/1024).toFixed(0) + ' KB)');

console.log('3/3 Writing HTML + copying assets...');
// Only copy specific assets (not Vite default stubs)
const assets = ['Vasu_Portifolio Image_2.png', 'Vasu_Data_Scientist.pdf'];
for (const f of assets) {
  const src = ROOT + '/public/' + f;
  if (fs.existsSync(src)) fs.copyFileSync(src, DIST + '/' + f);
}
fs.writeFileSync(DIST + '/index.html', `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <title>Vasu Mekala — Senior Data Scientist</title>
  <meta name="description" content="Senior Data Scientist — Production AI, Model Governance, GenAI Pipelines."/>
  <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🤖</text></svg>"/>
  <link rel="stylesheet" href="./style.css"/>
</head>
<body>
  <div id="root"></div>
  <script src="./bundle.js"></script>
</body>
</html>`);

console.log('\n✅  Build complete — dist/ is ready to deploy');
console.log('   To deploy: vercel dist/ --prod');
