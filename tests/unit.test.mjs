import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveLedgerTable } from '../src/ledger.mjs';

test('resolveLedgerTable routes partitioned currencies cleanly', () => {
  assert.equal(resolveLedgerTable('USD'), 'ledger_entries_usd');
  assert.equal(resolveLedgerTable('EUR'), 'ledger_entries_eur');
  assert.equal(resolveLedgerTable('GBP'), 'ledger_entries_gbp');
  assert.equal(resolveLedgerTable('JPY'), 'ledger_entries');
  assert.throws(() => resolveLedgerTable('INVALID'), /Invalid ISO currency/);
});
