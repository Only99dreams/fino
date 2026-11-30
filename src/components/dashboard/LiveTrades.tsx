import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ArrowDownRight, Activity } from "lucide-react";
import { SimulatedTrade, getBotLabel } from "@/lib/tradeSimulator";

interface LiveTradesProps {
  trades: SimulatedTrade[];
  filter: "all" | "open" | "closed";
  onFilterChange: (f: "all" | "open" | "closed") => void;
}

const LiveTrades = ({ trades, filter, onFilterChange }: LiveTradesProps) => {
  const filtered = filter === "all" ? trades : trades.filter((t) => t.status === filter);

  return (
    <div className="rounded-xl border border-border/50 bg-gradient-card shadow-card overflow-hidden h-full flex flex-col">
      <div className="flex items-center justify-between p-3 md:p-4 border-b border-border/30">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-primary" />
          <div>
            <h3 className="text-sm font-bold text-foreground">AI-Monitored Activity</h3>
            <p className="text-[9px] text-muted-foreground">Reference-market signals</p>
          </div>
        </div>
        <div className="flex gap-1">
          {(["all", "open", "closed"] as const).map((f) => (
            <button
              key={f}
              onClick={() => onFilterChange(f)}
              className={`px-2 py-0.5 text-[10px] font-semibold rounded-md transition-all ${
                filter === f
                  ? "bg-primary/15 text-primary border border-primary/30"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto min-h-0">
        {filtered.length === 0 ? (
          <div className="flex items-center justify-center h-32 text-xs text-muted-foreground">
            No activity yet
          </div>
        ) : (
          <div className="divide-y divide-border/20">
            <AnimatePresence initial={false}>
              {filtered.slice(0, 50).map((trade) => (
                <motion.div
                  key={trade.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-3 px-3 md:px-4 py-2.5 hover:bg-secondary/15 transition-colors"
                >
                  {/* Signal icon */}
                  <div className={`flex items-center justify-center h-6 w-6 rounded-md ${
                    trade.side === "BUY" ? "bg-profit-green/10" : "bg-loss-red/10"
                  }`}>
                    {trade.side === "BUY" ? (
                      <ArrowUpRight className="h-3.5 w-3.5 text-profit-green" />
                    ) : (
                      <ArrowDownRight className="h-3.5 w-3.5 text-loss-red" />
                    )}
                  </div>

                  {/* Market & program */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-semibold text-foreground">{trade.pair}</span>
                      <span className={`text-[9px] font-bold ${trade.side === "BUY" ? "text-profit-green" : "text-loss-red"}`}>
                        {trade.side}
                      </span>
                    </div>
                    <div className="text-[10px] text-muted-foreground">
                      {getBotLabel(trade.botType)} • {trade.openedAt.toLocaleTimeString()}
                    </div>
                  </div>

                  {/* Price */}
                  <div className="text-right">
                    <div className="text-[10px] font-mono text-muted-foreground">
                      {trade.entryPrice.toFixed(trade.entryPrice < 10 ? 4 : 2)}
                      {trade.exitPrice && (
                        <span className="text-muted-foreground/60"> → {trade.exitPrice.toFixed(trade.exitPrice < 10 ? 4 : 2)}</span>
                      )}
                    </div>
                    {trade.status === "closed" && trade.pnl !== null ? (
                      <span className={`text-xs font-bold font-mono ${trade.pnl >= 0 ? "text-profit-green" : "text-loss-red"}`}>
                        {trade.pnl >= 0 ? "+" : ""}${trade.pnl.toFixed(2)}
                      </span>
                    ) : (
                      <span className="text-[10px] text-primary font-semibold animate-pulse">Open</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveTrades;
