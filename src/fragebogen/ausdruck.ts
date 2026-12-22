import { abschnittTitel, ERGEBNIS_ABSCHNITTE } from './abschnitte';
import { checkliste, ergebnis, ergebnisGruppe } from './logik';
import { abdeckungsHinweise, aktivePfade, lageAntwortText } from './pfade';
import type { Antworten, Fragebogen, Lage } from './typen';
import {
  formularZettel,
  ZETTEL_EINLEITUNG,
  zettelFeldZeile,
  zettelUngeprueftText,
  type ZettelFormular,
} from './zettel';

/** Macht Text sicher für HTML. */
function sicher(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Ein Formular des Zettels als HTML. */
function zettelFormularHtml(formular: ZettelFormular, steuerjahr: number): string {
  const teile = [`<h3>${sicher(formular.name)}</h3>`];
  if (formular.ungeprueft) {
    teile.push(`<p class="ungeprueft">${sicher(zettelUngeprueftText(formular, steuerjahr))}</p>`);
  }
  for (const e of formular.eintraege) {
    const zusatz = e.gruppe === 'beachten' ? ` <span class="leise">(${sicher(abschnittTitel('beachten'))})</span>` : '';
    teile.push(`<p class="zettel-thema"><strong>${sicher(e.thema.titel)}</strong>${zusatz}</p>`);
    teile.push('<ul class="zettel">');
    for (const f of e.felder) {
      teile.push(`<li>${sicher(zettelFeldZeile(f, formular, steuerjahr))}</li>`);
    }
    for (const h of e.hinweise) {
      teile.push(`<li class="leise">${sicher(h)}</li>`);
    }
    teile.push('</ul>');
  }
  if (formular.beilagen.length > 0) {
    teile.push(`<p class="zettel-thema"><strong>Beilagen zum ${sicher(formular.name)}</strong></p>`);
    teile.push('<ul class="zettel">');
    for (const b of formular.beilagen) teile.push(`<li>• ${sicher(b)}</li>`);
    teile.push('</ul>');
  }
  return teile.join('\n');
}

/** TT.MM.JJJJ */
function datumText(datum: Date): string {
  const zwei = (n: number) => String(n).padStart(2, '0');
  return `${zwei(datum.getDate())}.${zwei(datum.getMonth() + 1)}.${datum.getFullYear()}`;
}

/**
 * Baut das HTML für das PDF „Meine Übersicht“: Ergebnis, Hinweise aus
 * Lage und Kurz-Check, den Ablauf, den Formular-Zettel und die Unterlagen-Checkliste mit den Haken. Reine Funktion –
 * sie enthält nur, was die App auch auf dem Bildschirm zeigt.
 */
export function ausdruckHtml(
  fragebogen: Fragebogen,
  antworten: Antworten,
  abgehakt: ReadonlySet<string>,
  erstelltAm: Date,
  lage: Lage = {},
): string {
  const eintraege = ergebnis(fragebogen, antworten);
  const hinweise = abdeckungsHinweise(fragebogen, antworten, lage);
  const liste = checkliste(fragebogen, antworten);
  const teile: string[] = [];

  const worum = aktivePfade(fragebogen, lage).includes('A')
    ? 'zur Arbeitnehmerveranlagung'
    : 'zur Arbeit über die Grenze';
  teile.push(`<h1>Meine Übersicht ${worum} ${fragebogen.steuerjahr}</h1>`);
  // Für ein Beratungsgespräch wichtig: Davon hängt ab, welche Themen hier stehen.
  const wohnen = lageAntwortText(lage, 'lage.wohnland');
  const arbeiten = lageAntwortText(lage, 'lage.arbeitslaender');
  if (wohnen && arbeiten) {
    teile.push(`<p><strong>Wohnen:</strong> ${sicher(wohnen)} · <strong>Arbeiten:</strong> ${sicher(arbeiten)}</p>`);
  }
  const entwurf = fragebogen.themen.some((t) => t.geprueftAm === null)
    ? ' Die Texte der App sind teilweise ein Entwurf und noch nicht von einer Fachperson geprüft.'
    : '';
  teile.push(
    `<p class="leise">Erstellt am ${datumText(erstelltAm)}. Das ist eine allgemeine Orientierung ` +
      `und keine Prüfung des persönlichen Falls.${entwurf}</p>`,
  );

  for (const { frage, sicher: istSicher } of hinweise) {
    teile.push(
      `<div class="hinweis"><strong>${
        istSicher ? 'Das erklärt die App noch nicht' : 'Hier waren Sie nicht sicher'
      }</strong><br>${sicher(frage.hinweis)}</div>`,
    );
  }

  for (const { status, titel } of ERGEBNIS_ABSCHNITTE) {
    const themen = eintraege.filter((e) => ergebnisGruppe(e) === status);
    if (themen.length === 0) {
      continue;
    }
    teile.push(`<h2>${sicher(titel)}</h2>`);
    teile.push('<ul class="themen">');
    for (const { thema } of themen) {
      const kurz = status === 'trifftNichtZu' ? '' : `<br><span>${sicher(thema.kurzGesagt)}</span>`;
      teile.push(`<li><strong>${sicher(thema.titel)}</strong>${kurz}</li>`);
    }
    teile.push('</ul>');
  }

  for (const ablauf of fragebogen.ablaeufe ?? []) {
    teile.push(`<h2>So geht es weiter: ${sicher(ablauf.titel)}</h2>`);
    teile.push('<ol class="schritte">');
    for (const { titel, text } of ablauf.schritte) {
      teile.push(`<li><strong>${sicher(titel)}</strong><br>${sicher(text)}</li>`);
    }
    teile.push('</ol>');
  }

  const zettel = formularZettel(fragebogen, antworten);
  const zettelFormulare = [...zettel.passend, ...zettel.selbstPruefen];
  if (zettelFormulare.length > 0) {
    const jahr = fragebogen.steuerjahr;
    const stand = [...new Set(zettelFormulare.map((f) => f.stand))].join(', ');
    teile.push('<h2 class="neue-seite">Mein Formular-Zettel</h2>');
    teile.push(`<p>${sicher(ZETTEL_EINLEITUNG)}</p>`);
    teile.push(
      `<p class="leise">Nach dem ${sicher(stand)}. Punkte und Kennzahlen können sich von Jahr zu Jahr ändern.</p>`,
    );
    for (const f of zettel.passend) teile.push(zettelFormularHtml(f, jahr));
    if (zettel.selbstPruefen.length > 0) {
      teile.push(`<h2>Mein Formular-Zettel: ${sicher(abschnittTitel('unklar'))}</h2>`);
      teile.push('<p class="leise">Hier waren Sie nicht sicher. Lesen Sie zuerst die Erklärung zum Thema.</p>');
      for (const f of zettel.selbstPruefen) teile.push(zettelFormularHtml(f, jahr));
    }
    if (zettel.ohneAngabe.length > 0) {
      teile.push(
        `<p class="leise">Ohne Stelle im Formular: ${sicher(zettel.ohneAngabe.map((e) => e.thema.titel).join(', '))}.</p>`,
      );
    }
  }

  teile.push('<h2>Meine Unterlagen</h2>');
  if (liste.length === 0) {
    teile.push('<p>Nach den Antworten gibt es hier nichts bereitzulegen.</p>');
  }
  for (const { thema, gruppe, punkte } of liste) {
    const zusatz = gruppe === 'koennteZutreffen' ? '' : ` <span class="leise">(${sicher(abschnittTitel(gruppe))})</span>`;
    teile.push(`<h3>${sicher(thema.titel)}${zusatz}</h3>`);
    teile.push('<ul class="haken">');
    for (const punkt of punkte) {
      const erledigt = abgehakt.has(punkt.id);
      teile.push(
        `<li><span class="kasten">${erledigt ? '&#9745;' : '&#9744;'}</span> ${sicher(punkt.text)}</li>`,
      );
    }
    teile.push('</ul>');
  }

  return `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<title>Meine Übersicht ${fragebogen.steuerjahr}</title>
<style>
  @page { margin: 18mm; }
  body { font-family: -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; font-size: 13pt; line-height: 1.45; color: #000; }
  h1 { font-size: 20pt; margin: 0 0 8pt; }
  h2 { font-size: 16pt; margin: 20pt 0 6pt; border-bottom: 1px solid #888; padding-bottom: 3pt; }
  h3 { font-size: 13pt; margin: 12pt 0 4pt; }
  h2, h3 { break-after: avoid; page-break-after: avoid; }
  ul { margin: 0; padding-left: 0; list-style: none; }
  li { margin: 0 0 6pt; break-inside: avoid; }
  .schritte { margin: 0; padding-left: 18pt; }
  .themen li { padding-left: 10pt; border-left: 3px solid #0b4f8a; }
  .kasten { font-size: 15pt; }
  .leise { color: #444; font-weight: normal; }
  .neue-seite { break-before: page; page-break-before: always; }
  .zettel-thema { margin: 8pt 0 2pt; break-after: avoid; page-break-after: avoid; }
  .zettel li { margin: 0 0 3pt; }
  .ungeprueft { font-weight: bold; border-left: 3px solid #8a6d00; padding-left: 8pt; }
  .hinweis { border: 1px solid #8a6d00; background: #fff6d6; padding: 8pt; margin: 8pt 0; break-inside: avoid; }
</style>
</head>
<body>
${teile.join('\n')}
</body>
</html>`;
}
