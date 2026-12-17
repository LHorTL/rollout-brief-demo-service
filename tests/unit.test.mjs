import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveLedgerTable } from '../src/ledger.mjs';

test('resolveLedgerTable validates ISO currency codes', () => {
  assert.ok(resolveLedgerTable('USD').startsWith('ledger_entries'));
  assert.throws(() => resolveLedgerTable('INVALID'), /Invalid ISO currency/);
});
