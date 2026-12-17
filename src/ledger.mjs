const PARTITION_TABLES = {
  USD: 'ledger_entries_usd',
  EUR: 'ledger_entries_eur',
  GBP: 'ledger_entries_gbp',
};

export function resolveLedgerTable(currency) {
  const normalized = String(currency || '').trim().toUpperCase();
  if (!/^[A-Z]{3}$/.test(normalized)) {
    throw new Error(`Invalid ISO currency code: ${currency}`);
  }
  return PARTITION_TABLES[normalized] ?? 'ledger_entries';
}
