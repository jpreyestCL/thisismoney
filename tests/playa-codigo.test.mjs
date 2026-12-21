import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../vacia-la-playa/index.html', import.meta.url), 'utf8');
const server = readFileSync(new URL('../server/leaderboard.mjs', import.meta.url), 'utf8');
const schema = readFileSync(new URL('../server/schema.sql', import.meta.url), 'utf8');
const nginx = readFileSync(new URL('../server/nginx-location.conf', import.meta.url), 'utf8');
const deploy = readFileSync(new URL('../.github/workflows/deploy.yml', import.meta.url), 'utf8');

assert.match(html, /id="cajaCodigo"/);
assert.match(html, /Código de seguridad/);
assert.match(html, /function mostrarCodigoSeguridad\(/);
assert.match(html, /function abrirConCodigo\(/);
assert.match(html, /action:'save'/);
assert.match(html, /action:'load'/);
assert.match(html, /vacia_codigo/);
assert.match(html, /tim\.strivexlatam\.com\/api\/playa/);

assert.match(server, /pathname === '\/playa'/);
assert.match(server, /function handlePlaya\(/);
assert.match(server, /createHash\('sha256'\)/);
assert.match(server, /playa_saves/);
assert.match(schema, /create table if not exists playa_saves/);
assert.match(nginx, /location = \/api\/playa/);
assert.match(nginx, /client_max_body_size 5m/);
assert.match(deploy, /\/api\/playa/);

console.log('código de la playa: ok');
