import fs from 'node:fs';
import path from 'node:path';
import { buildCss } from './build-css';

const ROOT = path.resolve(import.meta.dir, '..');
const DIST = path.join(ROOT, 'dist');
const REACT_RUNTIME = path.join(ROOT, 'src/lib/react-runtime.ts');
const REACT_DOM_CLIENT = path.join(ROOT, 'node_modules/react-dom/client.ts');
const REACT_DOM_MAIN = path.join(ROOT, 'node_modules/react-dom/index.ts');

async function build() {
  const start = Date.now();
  fs.mkdirSync(DIST, { recursive: true });

  // 1. Compile CSS utilities + theme variables
  buildCss();

  // 2. Bundle frontend React/TSX app with Bun.build using pure-ESM local React runtime
  const result = await Bun.build({
    entrypoints: [path.join(ROOT, 'src/main.tsx')],
    outdir: DIST,
    naming: 'app.js',
    target: 'browser',
    format: 'esm',
    minify: false,
    sourcemap: 'inline',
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
    console.error('[build] Bundle failed:');
    for (const log of result.logs) {
      console.error(log);
    }
    process.exit(1);
  }

  // 3. Emit dist/index.html linking compiled /styles.css and /app.js
  let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  html = html.replace(
    '</head>',
    '    <link rel="stylesheet" href="/styles.css" />\n  </head>'
  );
  html = html.replace(
    '<script type="module" src="/src/main.tsx"></script>',
    '<script type="module" src="/app.js"></script>'
  );
  fs.writeFileSync(path.join(DIST, 'index.html'), html, 'utf8');

  console.log(`[build] Success in ${Date.now() - start}ms -> dist/app.js, dist/styles.css, dist/index.html`);
}

build();
