-- 042_split_ledger.sql (Jira: PAY-1)
-- Split ledger_entries into currency-partitioned child tables for EUR/GBP/USD settlement isolation.
CREATE TABLE IF NOT EXISTS ledger_entries_usd (LIKE ledger_entries INCLUDING ALL);
CREATE TABLE IF NOT EXISTS ledger_entries_eur (LIKE ledger_entries INCLUDING ALL);
CREATE TABLE IF NOT EXISTS ledger_entries_gbp (LIKE ledger_entries INCLUDING ALL);

ALTER TABLE ledger_entries
  ADD COLUMN IF NOT EXISTS partition_shard TEXT NOT NULL DEFAULT 'usd';

CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_ledger_entries_shard_created
  ON ledger_entries (partition_shard, created_at DESC);
