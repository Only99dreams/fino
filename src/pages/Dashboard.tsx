import { useEffect, useState, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  CandlestickChart, ArrowDownToLine, Wallet, Gift, Users, Copy, DollarSign, Landmark,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Navbar from "@/components/Navbar";
import FooterCompact from "@/components/FooterCompact";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";
import TradingViewWidget from "@/components/TradingViewWidget";
import BotSelector from "@/components/dashboard/BotSelector";
import ActiveBots from "@/components/dashboard/ActiveBots";
import LiveTrades from "@/components/dashboard/LiveTrades";
import PortfolioStats from "@/components/dashboard/PortfolioStats";
import {
  BotConfig,
  BotType,
  TradingPair,
  SimulatedTrade,
  TRADING_PAIRS,
  generateSimulatedTrade,
  generateInitialTrades,
  getBotLabel,
} from "@/lib/tradeSimulator";

const Dashboard = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  // DB state
  const [profile, setProfile] = useState<any>(null);
  const [deposits, setDeposits] = useState<any[]>([]);
  const [withdrawals, setWithdrawals] = useState<any[]>([]);
  const [referralBonuses, setReferralBonuses] = useState<any[]>([]);
  const [totalInvested, setTotalInvested] = useState(0);

  // Withdraw
  const [showWithdrawForm, setShowWithdrawForm] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [withdrawWallet, setWithdrawWallet] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // AI-assisted allocation simulation
  const [bots, setBots] = useState<BotConfig[]>([]);
  const [trades, setTrades] = useState<SimulatedTrade[]>([]);
  const [selectedBotId, setSelectedBotId] = useState<string | null>(null);
  const [tradeFilter, setTradeFilter] = useState<"all" | "open" | "closed">("all");
  const [activeTab, setActiveTab] = useState<"trades" | "withdraw" | "deposits" | "referral">("trades");

  // Chart symbol follows the selected allocation's reference market
  const activePair = bots.find((b) => b.id === selectedBotId)?.pair || TRADING_PAIRS[0];

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!loading && !user) navigate("/auth");
  }, [user, loading, navigate]);

  useEffect(() => {
    if (!user) return;
    fetchData();
  }, [user]);

  const fetchData = async () => {
    if (!user) return;
    const [{ data: p }, { data: deps }, { data: wds }, { data: bonuses }] = await Promise.all([
      supabase.from("profiles").select("*").eq("user_id", user.id).single(),
      supabase.from("deposits").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
      supabase.from("withdrawals").select("*").eq("user_id", user.id).order("created_at", { ascending: false }),
      supabase.from("referral_bonuses").select("*").eq("referrer_user_id", user.id).order("created_at", { ascending: false }),
    ]);
    setProfile(p);
    setDeposits(deps || []);
    setWithdrawals(wds || []);
    setReferralBonuses(bonuses || []);
    const approved = deps?.filter((d) => d.status === "approved") || [];
    setTotalInvested(approved.reduce((s, d) => s + Number(d.amount), 0));
  };

  // Trade simulation loop
  useEffect(() => {
    const runningBots = bots.filter((b) => b.status === "running");
    if (runningBots.length === 0) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    intervalRef.current = setInterval(() => {
      const bot = runningBots[Math.floor(Math.random() * runningBots.length)];
      const isClose = Math.random() > 0.4;
      const newTrade = generateSimulatedTrade(bot, isClose);

      setTrades((prev) => [newTrade, ...prev].slice(0, 200));

      if (isClose && newTrade.pnl !== null) {
        setBots((prev) =>
          prev.map((b) =>
            b.id === bot.id
              ? { ...b, totalPnl: b.totalPnl + newTrade.pnl!, tradesCount: b.tradesCount + 1 }
              : b
          )
        );
      } else {
        setBots((prev) =>
          prev.map((b) =>
            b.id === bot.id ? { ...b, tradesCount: b.tradesCount + 1 } : b
          )
        );
      }
    }, 2000 + Math.random() * 3000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [bots]);

  const handleStartBot = useCallback((type: BotType, pair: TradingPair, investment: number) => {
    const newBot: BotConfig = {
      id: `bot-${Date.now()}`,
      type,
      pair,
      status: "running",
      investment,
      startedAt: new Date(),
      totalPnl: 0,
      tradesCount: 0,
    };
    setBots((prev) => [...prev, newBot]);
    setSelectedBotId(newBot.id);

    // Generate some initial history
    const initial = generateInitialTrades(newBot, 6);
    setTrades((prev) => [...initial, ...prev].slice(0, 200));

    // Update PnL from initial trades
    const closedPnl = initial
      .filter((t) => t.status === "closed" && t.pnl !== null)
      .reduce((s, t) => s + t.pnl!, 0);
    setBots((prev) =>
      prev.map((b) =>
        b.id === newBot.id
          ? { ...b, totalPnl: closedPnl, tradesCount: initial.length }
          : b
      )
    );

    toast({ title: `${type.toUpperCase()} allocation started on ${pair.symbol}` });
  }, [toast]);

  const handleStopBot = useCallback((botId: string) => {
    setBots((prev) => prev.map((b) => (b.id === botId ? { ...b, status: "stopped" } : b)));
    toast({ title: "Allocation paused" });
  }, [toast]);

  const handleWithdraw = async () => {
    if (!user) return;
    const amount = parseFloat(withdrawAmount);
    if (!amount || amount <= 0) {
      toast({ title: "Enter a valid amount", variant: "destructive" });
      return;
    }
    if (amount > availableProfit) {
      toast({ title: "Amount exceeds your available profit", variant: "destructive" });
      return;
    }
    if (!withdrawWallet.trim()) {
      toast({ title: "Enter your USDT TRC20 wallet address", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    const { error } = await supabase.from("withdrawals").insert({
      user_id: user.id,
      amount,
      wallet_address: withdrawWallet.trim(),
    });
    if (error) {
      toast({ title: error.message, variant: "destructive" });
    } else {
      toast({ title: "Withdrawal request submitted!" });
      setShowWithdrawForm(false);
      setWithdrawAmount("");
      setWithdrawWallet("");
      fetchData();
    }
    setSubmitting(false);
  };

  // Portfolio calculations
  const currentValue = totalInvested > 0 ? totalInvested * 1.08 : 0; // base 8% simulated growth
  const totalProfit = currentValue - totalInvested;
  const botPnl = bots.reduce((s, b) => s + b.totalPnl, 0);
  const combinedProfit = totalProfit + botPnl;
  const userProfit = combinedProfit * 0.7;
  const totalWithdrawn = withdrawals.filter((w) => w.status === "approved").reduce((s, w) => s + Number(w.amount), 0);
  const totalReferralBonus = referralBonuses.reduce((s, b) => s + Number(b.bonus_amount), 0);
  const availableProfit = userProfit + totalReferralBonus - totalWithdrawn;
  const runningBots = bots.filter((b) => b.status === "running");
  const totalTrades = trades.length;

  const referralLink = profile?.referral_code
    ? `${window.location.origin}/auth?ref=${profile.referral_code}`
    : "";

  if (loading) return <div className="flex min-h-screen items-center justify-center bg-background text-foreground">Loading...</div>;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 pt-24 md:pt-28 px-3 md:px-4 pb-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-3 mt-1">
          <div className="min-w-0 flex-1">
            <h1 className="text-base md:text-xl font-bold text-foreground truncate flex items-center gap-1.5">
              <Landmark className="h-4 w-4 text-primary flex-shrink-0" />
              Investment Portfolio
              {profile?.full_name && <span className="hidden sm:inline text-muted-foreground font-normal text-sm ml-2">· {profile.full_name}</span>}
            </h1>
          </div>
          <div className="flex gap-2 flex-shrink-0 ml-2">
            <Button
              size="sm"
              onClick={() => navigate("/deposit")}
              className="bg-gradient-gold text-primary-foreground font-semibold hover:opacity-90 text-xs h-8"
            >
              <DollarSign className="mr-1 h-3.5 w-3.5" /> Deposit
            </Button>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mb-3">
          <PortfolioStats
            totalInvested={totalInvested}
            currentValue={Math.round(currentValue + botPnl)}
            totalProfit={Math.round(combinedProfit)}
            userProfit={Math.round(userProfit)}
            referralBonus={totalReferralBonus}
            availableProfit={Math.round(availableProfit)}
            activeBots={runningBots.length}
            totalTrades={totalTrades}
          />
        </div>

        {/* Main Terminal Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
          {/* Center — Chart (shows first on mobile) */}
          <div className="lg:col-span-2 order-1 lg:order-2">
            <div className="rounded-xl border border-border/50 bg-gradient-card shadow-card overflow-hidden">
              <div className="flex items-center gap-2 px-3 py-2 border-b border-border/30">
                <CandlestickChart className="h-4 w-4 text-primary" />
                <span className="text-xs font-bold text-foreground">{activePair.symbol}</span>
                <span className="text-[10px] text-muted-foreground">· {activePair.label} reference</span>
                <span className="ml-auto flex items-center gap-1 text-[10px] text-profit-green">
                  <span className="h-1.5 w-1.5 rounded-full bg-profit-green animate-pulse" />
                  Market data
                </span>
              </div>
              <TradingViewWidget symbol={activePair.tvSymbol} theme="dark" height={320} />
            </div>
          </div>

          {/* Allocation controls (below chart on mobile, left sidebar on desktop) */}
          <div className="lg:col-span-1 space-y-3 order-2 lg:order-1">
            <BotSelector onStartBot={handleStartBot} disabled={totalInvested <= 0} />
            <ActiveBots
              bots={bots}
              onStopBot={handleStopBot}
              onSelectBot={setSelectedBotId}
              selectedBotId={selectedBotId}
            />
          </div>

          {/* Activity feed (below allocation controls on mobile) */}
          <div className="lg:col-span-1 order-3">
            <div className="h-[360px] md:h-[540px]">
              <LiveTrades trades={trades} filter={tradeFilter} onFilterChange={setTradeFilter} />
            </div>
          </div>
        </div>

        {/* Bottom panels — tabbed */}
        <div className="mt-3">
          <div className="flex gap-1 mb-2 overflow-x-auto pb-1 -mx-1 px-1">
            {(["trades", "withdraw", "deposits", "referral"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all whitespace-nowrap flex-shrink-0 ${
                  activeTab === tab
                    ? "bg-primary/15 text-primary border border-primary/30"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/30"
                }`}
              >
                {tab === "trades" ? "Activity" : tab === "withdraw" ? "Withdraw Returns" : tab === "deposits" ? "Deposits" : "Referrals"}
              </button>
            ))}
          </div>

          {/* Activity tab */}
          {activeTab === "trades" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="rounded-xl border border-border/50 bg-gradient-card shadow-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="border-b border-border/40 text-[10px] text-muted-foreground text-left">
                      <th className="px-3 py-2 font-medium">Market</th>
                      <th className="px-3 py-2 font-medium">Signal</th>
                      <th className="px-3 py-2 font-medium">Program</th>
                      <th className="px-3 py-2 font-medium">Entry</th>
                      <th className="px-3 py-2 font-medium">Exit</th>
                      <th className="px-3 py-2 font-medium">Return</th>
                      <th className="px-3 py-2 font-medium">Status</th>
                      <th className="px-3 py-2 font-medium">Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {trades.slice(0, 30).map((t) => (
                      <tr key={t.id} className="border-t border-border/20 hover:bg-secondary/15 transition-colors">
                        <td className="px-3 py-2 font-semibold text-foreground">{t.pair}</td>
                        <td className={`px-3 py-2 font-bold ${t.side === "BUY" ? "text-profit-green" : "text-loss-red"}`}>{t.side}</td>
                        <td className="px-3 py-2 text-muted-foreground">{getBotLabel(t.botType)}</td>
                        <td className="px-3 py-2 font-mono text-muted-foreground">{t.entryPrice.toFixed(t.entryPrice < 10 ? 4 : 2)}</td>
                        <td className="px-3 py-2 font-mono text-muted-foreground">{t.exitPrice?.toFixed(t.exitPrice < 10 ? 4 : 2) || "—"}</td>
                        <td className={`px-3 py-2 font-mono font-bold ${
                          t.pnl === null ? "text-muted-foreground" : t.pnl >= 0 ? "text-profit-green" : "text-loss-red"
                        }`}>
                          {t.pnl !== null ? `${t.pnl >= 0 ? "+" : ""}$${t.pnl.toFixed(2)}` : "—"}
                        </td>
                        <td className="px-3 py-2">
                          <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                            t.status === "open" ? "bg-primary/10 text-primary" : "bg-secondary/40 text-muted-foreground"
                          }`}>
                            {t.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-3 py-2 text-muted-foreground">{t.openedAt.toLocaleTimeString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {trades.length === 0 && (
                  <div className="text-center py-8 text-muted-foreground text-xs">Add an allocation to see monitored activity</div>
                )}
              </div>
            </motion.div>
          )}

          {/* Withdraw tab */}
          {activeTab === "withdraw" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="rounded-xl border border-border/50 bg-gradient-card p-4 shadow-card">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-sm font-bold text-foreground">Withdraw Returns</h2>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    USDT TRC20 • Available: <span className="font-bold text-profit-green">${availableProfit.toFixed(2)}</span>
                  </p>
                </div>
                {!showWithdrawForm && availableProfit > 0 && (
                  <Button onClick={() => setShowWithdrawForm(true)} size="sm" className="bg-gradient-gold text-primary-foreground font-semibold hover:opacity-90 text-xs h-8">
                    <ArrowDownToLine className="mr-1 h-3.5 w-3.5" /> Withdraw
                  </Button>
                )}
              </div>

              {availableProfit <= 0 && !showWithdrawForm && (
                <div className="rounded-xl border border-border/30 bg-secondary/20 p-4 text-center">
                  <Wallet className="mx-auto mb-2 h-8 w-8 text-muted-foreground/50" />
                  <p className="text-xs text-muted-foreground">No returns available for withdrawal yet.</p>
                </div>
              )}

              {showWithdrawForm && (
                <div className="rounded-xl border border-primary/15 bg-secondary/30 p-4 space-y-3">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-foreground">Amount (USD)</label>
                    <Input type="number" value={withdrawAmount} onChange={(e) => setWithdrawAmount(e.target.value)}
                      className="bg-background border-border/50 text-foreground h-9 text-xs" max={availableProfit} placeholder="0.00" />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-foreground">USDT Wallet (TRC20)</label>
                    <div className="relative">
                      <Wallet className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                      <Input placeholder="TRC20 address" value={withdrawWallet} onChange={(e) => setWithdrawWallet(e.target.value)}
                        className="pl-9 bg-background border-border/50 text-foreground h-9 text-xs" />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleWithdraw} disabled={submitting} size="sm" className="bg-gradient-gold text-primary-foreground font-semibold hover:opacity-90 text-xs h-8">
                      {submitting ? "Submitting..." : "Submit"}
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setShowWithdrawForm(false)} className="border-border/50 text-muted-foreground text-xs h-8">Cancel</Button>
                  </div>
                </div>
              )}

              {withdrawals.length > 0 && (
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-border/40 text-[10px] text-muted-foreground text-left">
                        <th className="px-3 py-2 font-medium">Amount</th>
                        <th className="px-3 py-2 font-medium">Wallet</th>
                        <th className="px-3 py-2 font-medium">Status</th>
                        <th className="px-3 py-2 font-medium">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {withdrawals.map((w) => (
                        <tr key={w.id} className="border-t border-border/20">
                          <td className="px-3 py-2 font-mono font-semibold text-profit-green">${Number(w.amount).toLocaleString()}</td>
                          <td className="px-3 py-2 font-mono text-muted-foreground text-[10px]">{w.wallet_address.slice(0, 10)}...</td>
                          <td className="px-3 py-2">
                            <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              w.status === "approved" ? "bg-profit-green/10 text-profit-green"
                              : w.status === "rejected" ? "bg-loss-red/10 text-loss-red"
                              : "bg-primary/10 text-primary"
                            }`}>{w.status}</span>
                          </td>
                          <td className="px-3 py-2 text-muted-foreground">{new Date(w.created_at).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </motion.div>
          )}

          {/* Deposits tab */}
          {activeTab === "deposits" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="rounded-xl border border-border/50 bg-gradient-card shadow-card overflow-hidden">
              {deposits.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-border/40 text-[10px] text-muted-foreground text-left">
                        <th className="px-3 py-2 font-medium">Plan</th>
                        <th className="px-3 py-2 font-medium">Amount</th>
                        <th className="px-3 py-2 font-medium">Status</th>
                        <th className="px-3 py-2 font-medium">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {deposits.map((d) => (
                        <tr key={d.id} className="border-t border-border/20 hover:bg-secondary/15">
                          <td className="px-3 py-2 font-medium text-foreground">{d.plan}</td>
                          <td className="px-3 py-2 font-mono font-semibold text-primary">${Number(d.amount).toLocaleString()}</td>
                          <td className="px-3 py-2">
                            <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              d.status === "approved" ? "bg-profit-green/10 text-profit-green"
                              : d.status === "rejected" ? "bg-loss-red/10 text-loss-red"
                              : "bg-primary/10 text-primary"
                            }`}>{d.status}</span>
                          </td>
                          <td className="px-3 py-2 text-muted-foreground">{new Date(d.created_at).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-8 text-muted-foreground text-xs">No deposits yet</div>
              )}
            </motion.div>
          )}

          {/* Referral tab */}
          {activeTab === "referral" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="rounded-xl border border-border/50 bg-gradient-card p-4 shadow-card">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Gift className="h-4 w-4 text-primary" />
                    <h3 className="text-sm font-bold text-foreground">Referral Program</h3>
                  </div>
                  <p className="mb-3 text-xs text-muted-foreground">
                    Earn <span className="font-bold text-primary">5% bonus</span> on every deposit from your referrals.
                  </p>
                  <div className="flex items-center gap-2 rounded-lg border border-border/50 bg-secondary/30 px-3 py-2">
                    <span className="flex-1 truncate font-mono text-xs text-primary">{referralLink || "Loading..."}</span>
                    <button onClick={() => {
                      if (referralLink) {
                        navigator.clipboard.writeText(referralLink);
                        toast({ title: "Referral link copied!" });
                      }
                    }} className="flex items-center gap-1 rounded-md bg-primary/10 px-2 py-1 text-[10px] font-bold text-primary hover:bg-primary/20 transition-colors">
                      <Copy className="h-3 w-3" /> Copy
                    </button>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="rounded-lg border border-border/50 bg-secondary/20 px-4 py-3 text-center">
                    <Users className="mx-auto mb-1 h-4 w-4 text-primary" />
                    <div className="text-lg font-bold text-foreground">{referralBonuses.length}</div>
                    <div className="text-[9px] uppercase tracking-wider text-muted-foreground">Referrals</div>
                  </div>
                  <div className="rounded-lg border border-border/50 bg-secondary/20 px-4 py-3 text-center">
                    <DollarSign className="mx-auto mb-1 h-4 w-4 text-profit-green" />
                    <div className="text-lg font-bold text-profit-green">${totalReferralBonus.toFixed(0)}</div>
                    <div className="text-[9px] uppercase tracking-wider text-muted-foreground">Earned</div>
                  </div>
                </div>
              </div>

              {referralBonuses.length > 0 && (
                <div className="mt-4 overflow-x-auto rounded-lg border border-border/30">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-border/30 text-[10px] text-muted-foreground text-left">
                        <th className="px-3 py-2 font-medium">Bonus</th>
                        <th className="px-3 py-2 font-medium">From Deposit</th>
                        <th className="px-3 py-2 font-medium">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {referralBonuses.map((b) => (
                        <tr key={b.id} className="border-t border-border/20">
                          <td className="px-3 py-2 font-mono font-bold text-profit-green">+${Number(b.bonus_amount).toFixed(2)}</td>
                          <td className="px-3 py-2 font-mono text-muted-foreground">{b.deposit_id?.slice(0, 8)}...</td>
                          <td className="px-3 py-2 text-muted-foreground">{new Date(b.created_at).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </main>
      <FooterCompact />
    </div>
  );
};

export default Dashboard;
