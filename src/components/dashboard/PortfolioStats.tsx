import { DollarSign, TrendingUp, BarChart3, Activity, ArrowDownToLine, Gift } from "lucide-react";
import { motion } from "framer-motion";

interface PortfolioStatsProps {
  totalInvested: number;
  currentValue: number;
  totalProfit: number;
  userProfit: number;
  referralBonus: number;
  availableProfit: number;
  activeBots: number;
  totalTrades: number;
}

const PortfolioStats = ({
  totalInvested,
  currentValue,
  totalProfit,
  userProfit,
  referralBonus,
  availableProfit,
  activeBots,
  totalTrades,
}: PortfolioStatsProps) => {
  const stats = [
    { label: "Invested", value: `$${totalInvested.toLocaleString()}`, icon: DollarSign, color: "text-foreground" },
    { label: "Portfolio", value: `$${currentValue.toLocaleString()}`, icon: BarChart3, color: "text-primary" },
    { label: "Total Return", value: `${totalProfit >= 0 ? "+" : ""}$${totalProfit.toFixed(0)}`, icon: TrendingUp, color: totalProfit >= 0 ? "text-profit-green" : "text-loss-red" },
    { label: "Your Share", value: `$${userProfit.toFixed(0)}`, icon: DollarSign, color: "text-profit-green" },
    { label: "Allocations", value: `${activeBots}`, icon: Activity, color: "text-primary" },
    { label: "Updates", value: `${totalTrades}`, icon: BarChart3, color: "text-muted-foreground" },
    { label: "Referrals", value: `$${referralBonus.toFixed(0)}`, icon: Gift, color: "text-primary" },
    { label: "Available", value: `$${availableProfit.toFixed(0)}`, icon: ArrowDownToLine, color: "text-profit-green" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2 md:gap-2">
      {stats.map((s, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.03 }}
          className="rounded-lg border border-border/40 bg-gradient-card p-2.5 md:p-3 text-center hover:border-primary/20 transition-all"
        >
          <s.icon className={`mx-auto h-3.5 w-3.5 mb-1 ${s.color}`} />
          <div className={`text-sm md:text-sm font-bold font-mono ${s.color} truncate`}>{s.value}</div>
          <div className="text-[9px] md:text-[10px] text-muted-foreground">{s.label}</div>
        </motion.div>
      ))}
    </div>
  );
};

export default PortfolioStats;
