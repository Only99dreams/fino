import { useState } from "react";
import { motion } from "framer-motion";
import { Landmark, Building2, ShieldCheck, Play, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import {
  BotType,
  TradingPair,
  TRADING_PAIRS,
  getBotLabel,
  BOT_DESCRIPTIONS,
} from "@/lib/tradeSimulator";

interface BotSelectorProps {
  onStartBot: (type: BotType, pair: TradingPair, investment: number) => void;
  disabled?: boolean;
}

const PROGRAM_OPTIONS: { type: BotType; icon: typeof Landmark; color: string }[] = [
  { type: "grid", icon: Landmark, color: "text-primary" },
  { type: "dca", icon: Building2, color: "text-profit-green" },
  { type: "scalping", icon: ShieldCheck, color: "text-primary" },
];

const BotSelector = ({ onStartBot, disabled }: BotSelectorProps) => {
  const [selectedBot, setSelectedBot] = useState<BotType>("grid");
  const [selectedPair, setSelectedPair] = useState<string>(TRADING_PAIRS[0].symbol);
  const [investment, setInvestment] = useState("500");
  const [expanded, setExpanded] = useState(true);

  const pair = TRADING_PAIRS.find((p) => p.symbol === selectedPair)!;

  const handleStart = () => {
    const amt = parseFloat(investment);
    if (!amt || amt <= 0) return;
    onStartBot(selectedBot, pair, amt);
  };

  return (
    <div className="rounded-xl border border-border/50 bg-gradient-card shadow-card overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-3 md:p-4 hover:bg-secondary/20 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Landmark className="h-4 w-4 text-primary" />
          <span className="text-sm font-bold text-foreground">Add Allocation</span>
        </div>
        {expanded ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
      </button>

      {expanded && (
        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} className="px-3 md:px-4 pb-4 space-y-3">
          {/* Program */}
          <div>
            <label className="mb-1.5 block text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Investment Program</label>
            <div className="grid grid-cols-3 gap-1.5">
              {PROGRAM_OPTIONS.map((b) => (
                <button
                  key={b.type}
                  onClick={() => !disabled && setSelectedBot(b.type)}
                  disabled={disabled}
                  className={`flex flex-col items-center gap-1 rounded-lg p-2 text-[10px] font-semibold transition-all border ${
                    disabled
                      ? "border-border/20 bg-secondary/10 text-muted-foreground/50 cursor-not-allowed"
                      : selectedBot === b.type
                        ? "border-primary/40 bg-primary/10 text-primary"
                        : "border-border/30 bg-secondary/20 text-muted-foreground hover:border-primary/20"
                  }`}
                >
                  <b.icon className={`h-4 w-4 ${selectedBot === b.type ? b.color : ""}`} />
                  <span className="leading-tight text-center">{getBotLabel(b.type)}</span>
                </button>
              ))}
            </div>
            <p className="mt-1.5 text-[10px] text-muted-foreground leading-tight">
              {BOT_DESCRIPTIONS[selectedBot]}
            </p>
            <p className="mt-1 text-[10px] text-primary/70 leading-tight">
              Need Government-linked Assets? A curated allocation is available on request.
            </p>
          </div>

          {/* Reference market */}
          <div>
            <label className="mb-1.5 block text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Reference Market</label>
            <Select value={selectedPair} onValueChange={setSelectedPair} disabled={disabled}>
              <SelectTrigger className={`h-9 bg-secondary/30 border-border/40 text-xs ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <div className="px-2 py-1 text-[10px] font-bold text-muted-foreground">DIGITAL ASSETS</div>
                {TRADING_PAIRS.filter((p) => p.category === "crypto").map((p) => (
                  <SelectItem key={p.symbol} value={p.symbol} className="text-xs">{p.symbol} – {p.label}</SelectItem>
                ))}
                <div className="px-2 py-1 text-[10px] font-bold text-muted-foreground mt-1">CURRENCIES</div>
                {TRADING_PAIRS.filter((p) => p.category === "forex").map((p) => (
                  <SelectItem key={p.symbol} value={p.symbol} className="text-xs">{p.symbol} – {p.label}</SelectItem>
                ))}
                <div className="px-2 py-1 text-[10px] font-bold text-muted-foreground mt-1">COMMODITIES</div>
                {TRADING_PAIRS.filter((p) => p.category === "commodity").map((p) => (
                  <SelectItem key={p.symbol} value={p.symbol} className="text-xs">{p.symbol} – {p.label}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Investment */}
          <div>
            <label className="mb-1.5 block text-[10px] uppercase tracking-wider text-muted-foreground font-medium">Allocation (USD)</label>
            <Input
              type="number"
              value={investment}
              onChange={(e) => setInvestment(e.target.value)}
              disabled={disabled}
              className={`h-9 bg-secondary/30 border-border/40 text-xs font-mono ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
              placeholder="500"
            />
          </div>

          {disabled && (
            <p className="text-[10px] text-loss-red text-center font-medium">
              You need an approved deposit before adding an allocation.
            </p>
          )}
          <Button
            onClick={handleStart}
            disabled={disabled}
            className="w-full bg-gradient-gold text-primary-foreground font-bold hover:opacity-90 shadow-gold transition-all text-xs h-9 disabled:opacity-50"
          >
            <Play className="mr-1.5 h-3.5 w-3.5" />
            {disabled ? "Deposit Required" : `Start ${getBotLabel(selectedBot)}`}
          </Button>
        </motion.div>
      )}
    </div>
  );
};

export default BotSelector;
