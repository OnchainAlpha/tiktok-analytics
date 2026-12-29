function calculate(text) {
  const raw = text.split(",").map((s) => s.trim());
  if (raw.length !== 5 || raw.some((t) => !/^\d{1,9}$/.test(t)))
    throw new RangeError("Enter exactly five whole viewer counts.");
  const counts = raw.map(Number);
  if (!counts[0] || counts.some((n, i) => i > 0 && n > counts[i - 1]))
    throw new RangeError("Start above zero and keep counts level or decreasing.");
  const pct = counts.map((n) => (100 * n) / counts[0]);
  const losses = counts.slice(1).map((n, i) => counts[i] - n);
  const drop = Math.max(...losses);
  const end = 10 * (losses.indexOf(drop) + 1);
  return { counts, pct, drop, start: end - 10, end, completion: pct[4] };
}
if (typeof module !== "undefined") module.exports = { calculate };
