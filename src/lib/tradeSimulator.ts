// Simulation engine for AI-assisted portfolio allocations
// Internal bot types are retained for compatibility with existing state.
export type BotType = "grid" | "dca" | "scalping";

export interface TradingPair {
  symbol: string;
  label: string;
  tvSymbol: string;
  category: "crypto" | "forex" | "commodity";
  basePrice: number;
  volatility: number; // percentage spread
}

export const TRADING_PAIRS: TradingPair[] = [
  // Crypto
  { symbol: "BTC/USDT", label: "Bitcoin", tvSymbol: "BINANCE:BTCUSDT", category: "crypto", basePrice: 97500, volatility: 0.015 },
  { symbol: "ETH/USDT", label: "Ethereum", tvSymbol: "BINANCE:ETHUSDT", category: "crypto", basePrice: 3650, volatility: 0.02 },
  { symbol: "SOL/USDT", label: "Solana", tvSymbol: "BINANCE:SOLUSDT", category: "crypto", basePrice: 185, volatility: 0.025 },
  { symbol: "BNB/USDT", label: "BNB", tvSymbol: "BINANCE:BNBUSDT", category: "crypto", basePrice: 680, volatility: 0.018 },
  { symbol: "XRP/USDT", label: "XRP", tvSymbol: "BINANCE:XRPUSDT", category: "crypto", basePrice: 2.35, volatility: 0.022 },
  // Forex
  { symbol: "EUR/USD", label: "Euro", tvSymbol: "FX:EURUSD", category: "forex", basePrice: 1.0845, volatility: 0.003 },
  { symbol: "GBP/USD", label: "Pound", tvSymbol: "FX:GBPUSD", category: "forex", basePrice: 1.2650, volatility: 0.004 },
  { symbol: "USD/JPY", label: "Yen", tvSymbol: "FX:USDJPY", category: "forex", basePrice: 150.25, volatility: 0.003 },
  // Commodities
  { symbol: "XAU/USD", label: "Gold", tvSymbol: "OANDA:XAUUSD", category: "commodity", basePrice: 2650, volatility: 0.008 },
  { symbol: "WTI/USD", label: "Oil", tvSymbol: "TVC:USOIL", category: "commodity", basePrice: 71.5, volatility: 0.012 },
];

export interface BotConfig {
  id: string;
  type: BotType;
  pair: TradingPair;
  status: "running" | "stopped";
  investment: number;
  startedAt: Date;
  totalPnl: number;
  tradesCount: number;
}

export interface SimulatedTrade {
  id: string;
  botId: string;
  botType: BotType;
  pair: string;
  side: "BUY" | "SELL";
  entryPrice: number;
  exitPrice: number | null;
  amount: number;
  pnl: number | null;
  status: "open" | "closed";
  openedAt: Date;
  closedAt: Date | null;
}

const BOT_LABELS: Record<BotType, string> = {
  grid: "Treasury Instruments",
  dca: "Public Infrastructure",
  scalping: "Sovereign Allocations",
};

export const getBotLabel = (type: BotType) => BOT_LABELS[type];

export const BOT_DESCRIPTIONS: Record<BotType, string> = {
  grid: "Short duration allocation model focused on treasury instruments.",
  dca: "Long term phased allocation across public infrastructure programs.",
  scalping: "Diversified exposure to sovereign opportunities across reference markets.",
};

let tradeIdCounter = 0;

export function generateSimulatedTrade(bot: BotConfig, isClosing = false): SimulatedTrade {
  const pair = bot.pair;
  const spread = pair.basePrice * pair.volatility;
  const currentPrice = pair.basePrice + (Math.random() - 0.5) * spread * 2;
  const side = Math.random() > 0.5 ? "BUY" : "SELL" as const;

  const tradeSize = bot.investment * (bot.type === "scalping" ? 0.05 : bot.type === "grid" ? 0.1 : 0.15);
  const amount = tradeSize / currentPrice;

  if (isClosing) {
    const priceDelta = (Math.random() - 0.35) * spread; // slight positive bias
    const exitPrice = side === "BUY" ? currentPrice + priceDelta : currentPrice - priceDelta;
    const pnl = side === "BUY"
      ? (exitPrice - currentPrice) * amount
      : (currentPrice - exitPrice) * amount;

    return {
      id: `trade-${++tradeIdCounter}`,
      botId: bot.id,
      botType: bot.type,
      pair: pair.symbol,
      side,
      entryPrice: currentPrice,
      exitPrice,
      amount,
      pnl: Math.round(pnl * 100) / 100,
      status: "closed",
      openedAt: new Date(Date.now() - Math.random() * 300000),
      closedAt: new Date(),
    };
  }

  return {
    id: `trade-${++tradeIdCounter}`,
    botId: bot.id,
    botType: bot.type,
    pair: pair.symbol,
    side,
    entryPrice: currentPrice,
    exitPrice: null,
    amount,
    pnl: null,
    status: "open",
    openedAt: new Date(),
    closedAt: null,
  };
}

export function formatPrice(price: number, pair: TradingPair): string {
  if (pair.category === "forex") return price.toFixed(4);
  if (price < 1) return price.toFixed(4);
  if (price < 100) return price.toFixed(2);
  return price.toFixed(2);
}

export function generateInitialTrades(bot: BotConfig, count = 8): SimulatedTrade[] {
  const trades: SimulatedTrade[] = [];
  for (let i = 0; i < count; i++) {
    trades.push(generateSimulatedTrade(bot, Math.random() > 0.3));
  }
  return trades.sort((a, b) => b.openedAt.getTime() - a.openedAt.getTime());
}
