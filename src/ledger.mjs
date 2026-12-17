export function resolveLedgerTable(currency) {
  const normalized = String(currency || '').trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(normalized)) {
    throw new Error(`Invalid ISO currency code: ${currency}`);
  }
  return 'ledger_entries';
}
