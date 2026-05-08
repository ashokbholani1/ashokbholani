const COINGECKO_BASE = 'https://api.coingecko.com/api/v3';

// Maps common crypto symbols to CoinGecko IDs
const CRYPTO_ID_MAP = {
  BTC: 'bitcoin', ETH: 'ethereum', BNB: 'binancecoin', SOL: 'solana',
  ADA: 'cardano', XRP: 'ripple', DOT: 'polkadot', DOGE: 'dogecoin',
  AVAX: 'avalanche-2', MATIC: 'matic-network', LINK: 'chainlink',
  LTC: 'litecoin', UNI: 'uniswap', ATOM: 'cosmos', XLM: 'stellar',
  ALGO: 'algorand', VET: 'vechain', FIL: 'filecoin', TRX: 'tron',
  SHIB: 'shiba-inu', USDT: 'tether', USDC: 'usd-coin', BUSD: 'binance-usd',
};

export async function fetchCryptoPrices(symbols) {
  const ids = symbols
    .map(s => CRYPTO_ID_MAP[s.toUpperCase()])
    .filter(Boolean)
    .join(',');
  if (!ids) return {};

  const res = await fetch(
    `${COINGECKO_BASE}/simple/price?ids=${ids}&vs_currencies=usd&include_24hr_change=true`
  );
  if (!res.ok) throw new Error('CoinGecko API error');
  const data = await res.json();

  const result = {};
  symbols.forEach(sym => {
    const id = CRYPTO_ID_MAP[sym.toUpperCase()];
    if (id && data[id]) {
      result[sym.toUpperCase()] = {
        price: data[id].usd,
        change24h: data[id].usd_24h_change ?? 0,
      };
    }
  });
  return result;
}

export async function fetchStockPrices(symbols, apiKey) {
  if (!apiKey) return {};
  const results = {};
  await Promise.all(
    symbols.map(async sym => {
      try {
        const res = await fetch(
          `https://finnhub.io/api/v1/quote?symbol=${sym.toUpperCase()}&token=${apiKey}`
        );
        if (!res.ok) return;
        const data = await res.json();
        if (data.c) {
          results[sym.toUpperCase()] = {
            price: data.c,
            change24h: data.dp ?? 0,
          };
        }
      } catch {
        // silently skip failed symbols
      }
    })
  );
  return results;
}

export async function fetchAllPrices(holdings, finnhubKey) {
  const cryptoSymbols = holdings
    .filter(h => h.type === 'crypto')
    .map(h => h.symbol);

  const stockSymbols = holdings
    .filter(h => h.type === 'stock' || h.type === 'etf')
    .map(h => h.symbol);

  const [cryptoPrices, stockPrices] = await Promise.all([
    cryptoSymbols.length ? fetchCryptoPrices(cryptoSymbols) : {},
    stockSymbols.length ? fetchStockPrices(stockSymbols, finnhubKey) : {},
  ]);

  return { ...cryptoPrices, ...stockPrices };
}
