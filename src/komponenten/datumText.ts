/** Datum in Worten, z. B. „30. April 2027“. Nimmt auch JJJJ-MM-TT (als Ortszeit). */
export function datumText(datum: Date | string): string {
  const d = typeof datum === 'string' ? new Date(`${datum}T00:00:00`) : datum;
  return d.toLocaleDateString('de-AT', { day: 'numeric', month: 'long', year: 'numeric' });
}
