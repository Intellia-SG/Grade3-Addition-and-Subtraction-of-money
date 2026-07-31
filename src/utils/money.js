/**
 * Money Arithmetic Utility
 * 
 * ALL calculations performed in integer cents internally to avoid floating-point inaccuracies.
 * Formatting converts cents back to "$X.XX" string representations.
 */

export function toCents(dollarString) {
  if (typeof dollarString === 'number') return Math.round(dollarString * 100);
  if (!dollarString) return 0;
  const cleaned = dollarString.toString().replace(/[^0-9.-]/g, '');
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? 0 : Math.round(parsed * 100);
}

export function formatCents(cents) {
  const safeCents = typeof cents === 'number' ? cents : 0;
  const dollars = Math.floor(Math.abs(safeCents) / 100);
  const remainder = Math.abs(safeCents) % 100;
  const sign = safeCents < 0 ? '-' : '';
  return `${sign}$${dollars}.${remainder.toString().padStart(2, '0')}`;
}

export function formatCentsCompact(cents) {
  if (cents < 100 && cents > -100 && cents !== 0) {
    return `${cents}¢`;
  }
  return formatCents(cents);
}

export function addCents(...amounts) {
  return amounts.reduce((sum, c) => sum + (typeof c === 'number' ? c : 0), 0);
}

export function subtractCents(a, b) {
  const safeA = typeof a === 'number' ? a : 0;
  const safeB = typeof b === 'number' ? b : 0;
  return safeA - safeB;
}

export function requiresRegroup(centsA, centsB, operation = 'add') {
  if (operation === 'add') {
    return (centsA % 100) + (centsB % 100) >= 100;
  } else {
    return (centsA % 100) < (centsB % 100);
  }
}

export function splitCents(cents) {
  const abs = Math.abs(cents);
  return {
    dollars: Math.floor(abs / 100),
    cents: abs % 100,
    sign: cents < 0 ? '-' : '',
  };
}
