import fs from 'node:fs';
import path from 'node:path';
import { buildCss } from './build-css';

const ROOT = path.resolve(import.meta.dir, '..');
const DIST = path.join(ROOT, 'dist');
const OUT_FILE = path.join(DIST, 'classic-study-bible-standalone.html');
const REACT_RUNTIME = path.join(ROOT, 'src/lib/react-runtime.ts');
const REACT_DOM_CLIENT = path.join(ROOT, 'node_modules/react-dom/client.ts');
const REACT_DOM_MAIN = path.join(ROOT, 'node_modules/react-dom/index.ts');

function escapeInlineScript(code: string): string {
  return code
    .replace(/<\/script/gi, '<\\/script')
    .replace(/<!--/g, '<\\!--');
}

function escapeInlineStyle(css: string): string {
  return css.replace(/<\/style/gi, '<\\/style');
}

async function buildStandalone() {
  const start = Date.now();
  fs.mkdirSync(DIST, { recursive: true });

  // 1. Compile Tailwind utilities + Classic Study Bible theme CSS
  buildCss();
  const css = fs.readFileSync(path.join(DIST, 'styles.css'), 'utf8');

  // 2. Build minified self-contained IIFE JS bundle using pure-ESM local React runtime
  const result = await Bun.build({
    entrypoints: [path.join(ROOT, 'src/main.tsx')],
    target: 'browser',
    format: 'iife',
    minify: true,
    sourcemap: 'none',
    define: {
      'process.env.NODE_ENV': JSON.stringify('production'),
    },
    plugins: [
      {
        name: 'local-react-esm',
        setup(b) {
          b.onResolve({ filter: /^react(\/jsx-(dev-)?runtime)?$/ }, () => ({
            path: REACT_RUNTIME,
          }));
          b.onResolve({ filter: /^react-dom\/client$/ }, () => ({
            path: REACT_DOM_CLIENT,
          }));
          b.onResolve({ filter: /^react-dom$/ }, () => ({
            path: REACT_DOM_MAIN,
          }));
        },
      },
    ],
  });

  if (!result.success) {
    console.error('[build-standalone] Bundle failed:');
    for (const log of result.logs) {
      console.error(log);
    }
    process.exit(1);
  }

  const jsCode = await result.outputs[0].text();

  // 3. Assemble self-contained single-file HTML
  const html = `<!doctype html>
<html lang="en" data-theme="ivory">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Logos Heritage Study Bible — 로고스 스터디 성경 (Portable Edition)</title>
    <style>${escapeInlineStyle(css)}</style>
  </head>
  <body class="bg-canvas text-ink antialiased selection:bg-gold-soft">
    <div id="root"></div>
    <script>window.__STANDALONE_MODE__ = true;</script>
    <script>${escapeInlineScript(jsCode)}</script>
  </body>
</html>
`;

  fs.writeFileSync(OUT_FILE, html, 'utf8');
  const bytes = fs.statSync(OUT_FILE).size;
  const kb = (bytes / 1024).toFixed(1);
  const mb = (bytes / (1024 * 1024)).toFixed(2);
  console.log(
    `[build-standalone] Success in ${Date.now() - start}ms -> ${OUT_FILE} (${bytes.toLocaleString()} bytes / ${kb} KB / ${mb} MB)`
  );
}

buildStandalone();
