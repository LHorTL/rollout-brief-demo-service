import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('PgBouncer pooler configuration supports prepared statements in transaction mode', () => {
  const cfg = fs.readFileSync(new URL('../infra/pgbouncer/pooler.ini', import.meta.url), 'utf8');
  const modeMatch = cfg.match(/^pool_mode\s*=\s*(\S+)/m);
  const prepMatch = cfg.match(/^max_prepared_statements\s*=\s*(\d+)/m);
  assert.ok(modeMatch, 'pool_mode must be configured');
  const poolMode = modeMatch[1];
  const maxPrepared = Number(prepMatch?.[1] ?? 0);

  if (poolMode === 'transaction') {
    assert.ok(
      maxPrepared > 0,
      'INFRA-1 check failed: PgBouncer pool_mode=transaction with max_prepared_statements=0 breaks partitioned ledger prepared queries',
    );
  }
});
