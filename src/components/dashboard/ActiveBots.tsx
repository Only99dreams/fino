import { motion } from "framer-motion";
import { Grid3X3, TrendingDown, Zap, Square, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BotConfig, getBotLabel } from "@/lib/tradeSimulator";

interface ActiveBotsProps {
  bots: BotConfig[];
  onStopBot: (botId: string) => void;
  onSelectBot: (botId: string) => void;
  selectedBotId: string | null;
}

const BOT_ICONS = {
  grid: Grid3X3,
  dca: TrendingDown,
  scalping: Zap,
};

const ActiveBots = ({ bots, onStopBot, onSelectBot, selectedBotId }: ActiveBotsProps) => {
  const runningBots = bots.filter((b) => b.status === "running");

  if (runningBots.length === 0) {
    return (
      <div className="rounded-xl border border-border/50 bg-gradient-card p-4 shadow-card">
        <div className="flex items-center gap-2 mb-3">
          <Activity className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-bold text-foreground">Active Bots</span>
        </div>
        <div className="text-center py-6">
          <Activity className="mx-auto h-8 w-8 text-muted-foreground/30 mb-2" />
          <p className="text-xs text-muted-foreground">No bots running</p>
          <p className="text-[10px] text-muted-foreground/60 mt-1">Launch a bot to start trading</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border/50 bg-gradient-card shadow-card overflow-hidden">
      <div className="flex items-center gap-2 p-3 md:p-4 border-b border-border/30">
        <Activity className="h-4 w-4 text-profit-green" />
        <span className="text-sm font-bold text-foreground">Active Bots</span>
        <span className="ml-auto text-[10px] bg-profit-green/10 text-profit-green px-2 py-0.5 rounded-full font-bold">
          {runningBots.length} Running
        </span>
      </div>
      <div className="divide-y divide-border/20 max-h-[300px] overflow-y-auto">
        {runningBots.map((bot) => {
          const Icon = BOT_ICONS[bot.type];
          const isSelected = selectedBotId === bot.id;
          return (
            <motion.button
              key={bot.id}
              onClick={() => onSelectBot(bot.id)}
              className={`w-full text-left p-3 hover:bg-secondary/20 transition-all ${isSelected ? "bg-primary/5 border-l-2 border-l-primary" : ""}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <Icon className="h-3.5 w-3.5 text-primary" />
                  <span className="text-xs font-semibold text-foreground">{getBotLabel(bot.type)}</span>
                </div>
                <span className="flex items-center gap-1 text-[10px] text-profit-green">
                  <span className="h-1.5 w-1.5 rounded-full bg-profit-green animate-pulse" />
                  Live
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-muted-foreground">{bot.pair.symbol}</span>
                <span className={`text-xs font-bold font-mono ${bot.totalPnl >= 0 ? "text-profit-green" : "text-loss-red"}`}>
                  {bot.totalPnl >= 0 ? "+" : ""}${bot.totalPnl.toFixed(2)}
                </span>
              </div>
              <div className="flex items-center justify-between mt-1">
                <span className="text-[10px] text-muted-foreground">${bot.investment.toLocaleString()} allocated</span>
                <span className="text-[10px] text-muted-foreground">{bot.tradesCount} trades</span>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  onStopBot(bot.id);
                }}
                className="mt-2 h-6 w-full text-[10px] text-loss-red hover:text-loss-red hover:bg-loss-red/10 border border-loss-red/20"
              >
                <Square className="mr-1 h-2.5 w-2.5" /> Stop Bot
              </Button>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default ActiveBots;
