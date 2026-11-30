type TickerItem = {
  label: string;
  detail: string;
  status: string;
};

const items: TickerItem[] = [
  { label: "Treasury Instruments", detail: "Short duration", status: "Open" },
  { label: "Public Infrastructure", detail: "Long term", status: "Open" },
  { label: "Sovereign Allocations", detail: "Diversified", status: "Open" },
  { label: "Government-linked Assets", detail: "Curated mandate", status: "By request" },
  { label: "Portfolio Reporting", detail: "Real-time dashboard", status: "Live" },
  { label: "USDT TRC20", detail: "Verified payment network", status: "Active" },
];

const MarketTicker = () => {
  const loop = [...items, ...items];

  return (
    <div className="fixed top-[57px] md:top-[65px] left-0 right-0 z-40 overflow-hidden border-b border-primary/15 bg-background/90 backdrop-blur-md">
      <div className="flex animate-ticker whitespace-nowrap py-1.5 md:py-2">
        {loop.map((item, i) => (
          <div key={i} className="mx-3 inline-flex items-center gap-2 md:mx-6">
            <span className="h-1.5 w-1.5 rounded-full bg-primary/70" />
            <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-foreground/80 md:text-[10px]">
              {item.label}
            </span>
            <span className="text-[9px] text-muted-foreground md:text-[10px]">
              {item.detail}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-primary md:text-[10px]">
              {item.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketTicker;
