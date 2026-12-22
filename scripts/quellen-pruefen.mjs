/**
 * Ruft alle Adressen aus `src/inhalte/` auf und meldet tote Links.
 * Aufruf: `npm run quellen`. Vergleicht nicht, ob der Inhalt der Seiten gleich geblieben ist.
 *
 * Tot (Fehlercode 1): 404, 410 oder eine Seite, die „nicht gefunden“ im Titel trägt.
 * Nur gemeldet: alles, was auch an einer Sperre für Automaten oder am Netz liegen kann.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const GLEICHZEITIG = 6;
const ZEITLIMIT_MS = 30000;
const NICHT_GEFUNDEN = /<title[^>]*>[^<]*(nicht gefunden|not found|\b404\b)[^<]*<\/title>/i;

const adressen = new Map();
for (const eintrag of readdirSync('src/inhalte', { recursive: true })) {
  const datei = String(eintrag);
  if (!datei.endsWith('.ts')) {
    continue;
  }
  const text = readFileSync(join('src/inhalte', datei), 'utf8');
  for (const [url] of text.matchAll(/https:\/\/[^\s'"`<>]+\/[^\s'"`<>]*/g)) {
    adressen.set(url, [...(adressen.get(url) ?? []), datei]);
  }
}

async function pruefe(url) {
  try {
    const antwort = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Linkpruefung)' },
      signal: AbortSignal.timeout(ZEITLIMIT_MS),
    });
    const html = (antwort.headers.get('content-type') ?? '').includes('html');
    const text = html ? await antwort.text() : '';
    if (!html) {
      await antwort.body?.cancel();
    }
    if (antwort.status === 404 || antwort.status === 410 || NICHT_GEFUNDEN.test(text)) {
      return { art: 'tot', grund: `Seite nicht gefunden (${antwort.status})` };
    }
    return antwort.ok ? { art: 'ok' } : { art: 'unklar', grund: `Antwort ${antwort.status}` };
  } catch (fehler) {
    return { art: 'unklar', grund: fehler.cause?.code ?? fehler.name };
  }
}

const offen = [...adressen.keys()].sort();
const gesamt = offen.length;
const befunde = [];
await Promise.all(
  Array.from({ length: GLEICHZEITIG }, async () => {
    for (let url = offen.shift(); url; url = offen.shift()) {
      befunde.push({ url, ...(await pruefe(url)) });
    }
  }),
);

const tot = befunde.filter((b) => b.art === 'tot');
const unklar = befunde.filter((b) => b.art === 'unklar');
for (const [titel, liste] of [
  ['TOT', tot],
  ['NICHT ERREICHBAR, von Hand prüfen', unklar],
]) {
  for (const { url, grund } of liste) {
    console.log(`${titel}: ${url}\n  ${grund} · ${[...new Set(adressen.get(url))].join(', ')}`);
  }
}
console.log(`${gesamt} Adressen: ${tot.length} tot, ${unklar.length} nicht erreichbar.`);
process.exitCode = tot.length > 0 || gesamt === 0 ? 1 : 0;
