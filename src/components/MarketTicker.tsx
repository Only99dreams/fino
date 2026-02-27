import { useEffect, useState } from "react";

type TickerItem = {
  symbol: string;
  price: number;
  change: number;
};

const baseData: TickerItem[] = [
  { symbol: "XAU/USD", price: 2645.30, change: 1.24 },
  { symbol: "WTI Oil", price: 78.42, change: -0.56 },
  { symbol: "AAPL", price: 234.56, change: 2.13 },
  { symbol: "NVDA", price: 892.10, change: 3.47 },
  { symbol: "MSFT", price: 428.90, change: 0.89 },
  { symbol: "GOOGL", price: 178.34, change: 1.56 },
  { symbol: "BTC/USD", price: 97542.00, change: -1.12 },
  { symbol: "ETH/USD", price: 3456.78, change: 2.34 },
];

const MarketTicker = () => {
  const [data, setData] = useState(baseData);

  useEffect(() => {
    const interval = setInterval(() => {
      setData((prev) =>
        prev.map((item) => {
          const fluctuation = (Math.random() - 0.48) * item.price * 0.002;
          const newPrice = item.price + fluctuation;
          const newChange = item.change + (Math.random() - 0.5) * 0.1;
          return { ...item, price: newPrice, change: newChange };
        })
      );
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const items = [...data, ...data];

  return (
    <div className="fixed top-[57px] md:top-[65px] left-0 right-0 z-40 overflow-hidden border-b border-border/20 bg-background/60 backdrop-blur-md">
      <div className="flex animate-ticker whitespace-nowrap py-1.5 md:py-2">
        {items.map((item, i) => (
          <div key={i} className="mx-3 md:mx-6 inline-flex items-center gap-1.5 md:gap-2 text-[10px] md:text-xs">
            <span className="font-medium text-foreground/80">{item.symbol}</span>
            <span className="font-mono text-foreground/60">
              ${item.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            <span
              className={`font-mono font-semibold ${
                item.change >= 0 ? "text-profit-green" : "text-loss-red"
              }`}
            >
              {item.change >= 0 ? "+" : ""}
              {item.change.toFixed(2)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketTicker;
