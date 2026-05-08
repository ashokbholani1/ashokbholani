import { useState, useEffect, useCallback } from 'react';
import { fetchAllPrices } from '../services/priceService';

const STORAGE_KEY = 'portfolio_holdings';
const SETTINGS_KEY = 'portfolio_settings';

const DEFAULT_SETTINGS = { finnhubKey: '' };

export function usePortfolio() {
  const [holdings, setHoldings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [settings, setSettings] = useState(() => {
    try {
      return { ...DEFAULT_SETTINGS, ...JSON.parse(localStorage.getItem(SETTINGS_KEY)) };
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [prices, setPrices] = useState({});
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [priceHistory, setPriceHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('portfolio_history')) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(holdings));
  }, [holdings]);

  useEffect(() => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('portfolio_history', JSON.stringify(priceHistory));
  }, [priceHistory]);

  const refreshPrices = useCallback(async () => {
    if (!holdings.length) return;
    setLoading(true);
    try {
      const newPrices = await fetchAllPrices(holdings, settings.finnhubKey);
      setPrices(newPrices);
      setLastUpdated(new Date());

      // Record snapshot for history chart
      const totalValue = holdings.reduce((sum, h) => {
        const p = newPrices[h.symbol.toUpperCase()];
        const price = p ? p.price : h.currentPrice;
        return sum + h.quantity * price;
      }, 0);

      setPriceHistory(prev => {
        const entry = { date: new Date().toLocaleDateString(), value: +totalValue.toFixed(2) };
        const updated = [...prev, entry].slice(-30); // keep last 30 snapshots
        return updated;
      });
    } catch (err) {
      console.error('Price fetch error:', err);
    } finally {
      setLoading(false);
    }
  }, [holdings, settings.finnhubKey]);

  // Auto-refresh every 60 seconds
  useEffect(() => {
    refreshPrices();
    const interval = setInterval(refreshPrices, 60_000);
    return () => clearInterval(interval);
  }, [refreshPrices]);

  const addHolding = useCallback((holding) => {
    setHoldings(prev => [...prev, { ...holding, id: Date.now().toString() }]);
  }, []);

  const removeHolding = useCallback((id) => {
    setHoldings(prev => prev.filter(h => h.id !== id));
  }, []);

  const updateSettings = useCallback((updates) => {
    setSettings(prev => ({ ...prev, ...updates }));
  }, []);

  // Enrich holdings with live prices
  const enrichedHoldings = holdings.map(h => {
    const liveData = prices[h.symbol.toUpperCase()];
    const currentPrice = liveData ? liveData.price : h.currentPrice;
    const change24h = liveData ? liveData.change24h : 0;
    const invested = h.quantity * h.buyPrice;
    const value = h.quantity * currentPrice;
    const pnl = value - invested;
    const pnlPct = invested > 0 ? (pnl / invested) * 100 : 0;
    return { ...h, currentPrice, change24h, invested, value, pnl, pnlPct };
  });

  const summary = enrichedHoldings.reduce(
    (acc, h) => ({
      totalInvested: acc.totalInvested + h.invested,
      totalValue: acc.totalValue + h.value,
      totalPnl: acc.totalPnl + h.pnl,
    }),
    { totalInvested: 0, totalValue: 0, totalPnl: 0 }
  );
  summary.totalPnlPct =
    summary.totalInvested > 0 ? (summary.totalPnl / summary.totalInvested) * 100 : 0;

  return {
    holdings: enrichedHoldings,
    summary,
    prices,
    loading,
    lastUpdated,
    priceHistory,
    settings,
    addHolding,
    removeHolding,
    refreshPrices,
    updateSettings,
  };
}
