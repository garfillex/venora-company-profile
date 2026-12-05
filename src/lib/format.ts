/** Format angka ke Rupiah tanpa bergantung pada locale runtime: Rp1.250.000 */
export function rp(n: number): string {
  const sign = n < 0 ? "−" : "";
  const s = Math.abs(Math.round(n))
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return `${sign}Rp${s}`;
}

export function cx(...c: Array<string | false | null | undefined>): string {
  return c.filter(Boolean).join(" ");
}
