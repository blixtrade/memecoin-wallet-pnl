import test from 'node:test';
import assert from 'node:assert/strict';
import { view } from '../index.js';

test('partial summaries use placeholders and preserve zero trades', () => {
  const partial = view({ wallet: 'ABC' });
  assert.match(partial, /^Wallet:\s+ABC\nCoin:\s+-\nTrades:\s+-\n/);
  assert.doesNotMatch(partial, /undefined|NaN|null/);
  const empty = view({ mint: 'XYZ', trades: 0, bought_sol: 0, sold_sol: 0 });
  assert.match(empty, /^Wallet:\s+-\nCoin:\s+XYZ\nTrades:\s+0\nSpent:\s+0 SOL\nGot back:\s+0 SOL/);
});
