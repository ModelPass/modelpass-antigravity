import { compile } from './engine.mjs';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

const host = 'antigravity';
const at = (path) => fileURLToPath(new URL('../' + path, import.meta.url));
const read = (path) => fs.readFileSync(at(path), 'utf8').replaceAll('\r\n', '\n');
const palette = JSON.parse(read('src/palette.json'));
const out = {};
let css = '/* ModelPass ' + host + ' 0.2.0. Generated from src/. See LICENSE and NOTICE. */\n';
for (const variant of ['light', 'dark']) {
  const p = palette[variant];
  const scope = variant === 'light' ? 'body:not(.dark)' : 'body.dark';
  css += scope + ' {\n';
  for (const [name, value] of Object.entries(p)) {
    if (!/^[a-zA-Z]+$/.test(name) || !/^#[0-9a-f]{6}$/i.test(value))
      throw Error('Invalid palette entry: ' + name);
    css += '  --mp-' + name + ': ' + value + ';\n';
  }
  css += '}\n';
}
css += read('src/host.css');
for (const [, name] of css.matchAll(/var\(--mp-(\w+)\)/g)) {
  if (['mono', 'ui'].includes(name)) continue;
  if (!palette.dark[name] || !palette.light[name]) throw Error('Invalid reference: ' + name);
}
out['theme/custom.css'] = css;
compile(host, read, css, out);
const template = read('src/preview.html');
out['preview.html'] = template.replace('/*THEME*/', () => css);
for (const [path, text] of Object.entries(out)) {
  if (process.argv.includes('--check')) {
    if (read(path) !== text) throw Error('Rebuild required: ' + path);
  } else {
    fs.mkdirSync(at('theme/'), { recursive: true });
    fs.writeFileSync(at(path), text);
  }
  console.log(path + ' OK');
}
