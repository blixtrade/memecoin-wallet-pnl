import { call, addr, API, KEY_URL, MemecoinApiError } from './lib/client.js';
import { usd, pct, num, short, ago, yes, table } from './lib/format.js';
export { API, KEY_URL, MemecoinApiError };
export const USAGE = 'Usage: memecoin-wallet-pnl <wallet> <mint> [--json]';

/** What a wallet spent and got back on one coin. */
export const walletPnl = (wallet, mint, o = {}) => { addr(mint, 'mint'); return call('/v1/memecoin/wallet/' + addr(wallet, 'wallet') + '/pnl', { ...o, query: { mint } }); };

const sign = (n, d = 4) => n == null ? '-' : (n > 0 ? '+' : '') + num(n, d);

export function view(d) {
  return [
    'Wallet:     ' + (d.wallet ?? '-'), 'Coin:       ' + (d.mint ?? '-'), 'Trades:     ' + (d.trades == null ? '-' : d.trades),
    'Spent:      ' + num(d.bought_sol, 4) + ' SOL', 'Got back:   ' + num(d.sold_sol, 4) + ' SOL',
    'Realized:   ' + sign(d.realized_pnl_sol) + ' SOL (' + usd(d.realized_pnl_usd) + ')',
    'Open:       ' + num(d.tokens_held_by_trades, 0) + ' tokens, cost ' + num(d.open_cost_sol, 4) + ' SOL, worth ' + num(d.open_value_sol, 4) + ' SOL (' + sign(d.unrealized_pnl_sol) + ')',
  ].join('\n');
}

export async function run(args) {
  const [wallet, mint] = args._;
  if (!wallet || !mint) throw new Error(USAGE);
  addr(mint, 'mint');
  const data = await walletPnl(wallet, mint);
  return { data, text: view(data) };
}
