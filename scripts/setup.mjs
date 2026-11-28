// Crea backend/.env y frontend/.env a partir de sus .env.example si todavía no existen.
// Se ejecuta solo después de `npm install` (postinstall) o a mano con `npm run setup`.
import { copyFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');

for (const carpeta of ['backend', 'frontend']) {
  const ejemplo = join(raiz, carpeta, '.env.example');
  const destino = join(raiz, carpeta, '.env');
  if (existsSync(ejemplo) && !existsSync(destino)) {
    copyFileSync(ejemplo, destino);
    console.log(`[setup] creado ${carpeta}/.env (edítalo si hace falta)`);
  }
}
