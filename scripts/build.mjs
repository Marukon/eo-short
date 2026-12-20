import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = path.join(rootDir, 'src');
const publicDir = path.join(rootDir, 'public');
const assetsDir = path.join(publicDir, 'assets');
const routerOut = path.join(rootDir, 'functions', '[slug]', 'index.js');

// Combine build timestamp + random bytes so every deployment generates unique filenames
const buildNonce = `${Date.now().toString(36)}-${crypto.randomBytes(4).toString('hex')}`;

function writeHashedAsset(srcFile, baseName, ext) {
  const content = fs.readFileSync(path.join(srcDir, srcFile), 'utf8');
  const hash = crypto
    .createHash('sha256')
    .update(content)
    .update(buildNonce)
    .digest('hex')
    .slice(0, 10);
  const fileName = `${baseName}.${hash}.${ext}`;
  fs.writeFileSync(path.join(assetsDir, fileName), content, 'utf8');
  return `/assets/${fileName}`;
}

fs.rmSync(assetsDir, { recursive: true, force: true });
fs.mkdirSync(assetsDir, { recursive: true });

const stylesUrl = writeHashedAsset('styles.css', 'styles', 'css');
const themeJsUrl = writeHashedAsset('theme.js', 'theme', 'js');
const appJsUrl = writeHashedAsset('app.js', 'app', 'js');

const template = fs.readFileSync(path.join(srcDir, 'router.template.js'), 'utf8');
const generatedRouter = template
  .replaceAll('__STYLES_URL__', stylesUrl)
  .replaceAll('__THEME_JS_URL__', themeJsUrl)
  .replaceAll('__APP_JS_URL__', appJsUrl);

fs.writeFileSync(routerOut, generatedRouter, 'utf8');

console.log('Build complete:');
console.log(` - ${stylesUrl}`);
console.log(` - ${themeJsUrl}`);
console.log(` - ${appJsUrl}`);
console.log(' - functions/[slug]/index.js updated');
