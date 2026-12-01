import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  Building2,
  Landmark,
  LogIn,
  MessageSquare,
  ShieldCheck,
  TrendingUp,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import GovSeal from "./GovSeal";

const programs = [
  { name: "Treasury Instruments", tag: "Short duration", icon: Landmark },
  { name: "Public Infrastructure", tag: "Long term", icon: Building2 },
  { name: "Sovereign Allocations", tag: "Diversified", icon: ShieldCheck },
  { name: "Government-linked Assets", tag: "Curated", icon: MessageSquare },
];

const stats = [
  { icon: ShieldCheck, label: "Program Backing", value: "Government", color: "text-primary" },
  { icon: TrendingUp, label: "Your Share", value: "70%", color: "text-primary" },
  { icon: Bot, label: "Monitoring", value: "24/7 AI", color: "text-foreground" },
  { icon: Users, label: "Active Investors", value: "2,400+", color: "text-foreground" },
];

const HeroSection = () => {
  const { user } = useAuth();

  return (
    <section className="relative overflow-hidden bg-gradient-hero pt-28 md:pt-36 pb-16 md:pb-24">
      <div className="pointer-events-none absolute inset-0 bg-official-grid opacity-60" />
      <div className="pointer-events-none absolute inset-0 bg-official-rules opacity-30" />
      <div className="pointer-events-none absolute -right-24 top-24 hidden lg:block">
        <GovSeal size="lg" subdued />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-6">
              <span className="inline-flex items-center gap-2 border border-primary/35 bg-primary/10 px-3 py-1.5">
                <Landmark className="h-3.5 w-3.5 text-primary" strokeWidth={1.6} />
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-primary">
                  Operated by Horizon Legacy Trust
                </span>
              </span>
            </div>

            <h1 className="max-w-3xl font-display text-4xl leading-[1.08] text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              Government-backed investments,
              <span className="mt-1 block text-primary">built with discipline.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
              Access treasury, infrastructure, sovereign, and curated government-linked programs with
              AI-assisted monitoring, clear reporting, and a single portfolio view.
            </p>

            <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
              {user ? (
                <>
                  <Link to="/deposit">
                    <Button className="w-full bg-primary px-7 font-semibold text-primary-foreground shadow-gold hover:bg-primary/90 sm:w-auto">
                      Begin Investing
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link to="/dashboard">
                    <Button variant="outline" className="w-full border-primary/25 text-foreground hover:border-primary/50 hover:bg-primary/5 sm:w-auto">
                      View Portfolio
                    </Button>
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/auth">
                    <Button className="w-full bg-primary px-7 font-semibold text-primary-foreground shadow-gold hover:bg-primary/90 sm:w-auto">
                      Get Started
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                  <Link to="/auth">
                    <Button variant="outline" className="w-full border-primary/25 text-foreground hover:border-primary/50 hover:bg-primary/5 sm:w-auto">
                      <LogIn className="mr-2 h-4 w-4" />
                      Secure Sign In
                    </Button>
                  </Link>
                </>
              )}
            </div>

            <div className="mt-10 grid max-w-2xl grid-cols-2 gap-px border border-primary/15 bg-primary/10">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 + i * 0.08 }}
                  className="bg-background/85 p-4 md:p-5"
                >
                  <stat.icon className="mb-3 h-4 w-4 text-primary/70" strokeWidth={1.6} />
                  <div className={`font-display text-xl font-semibold md:text-2xl ${stat.color}`}>{stat.value}</div>
                  <div className="mono-label mt-1.5">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="institution-card p-5 md:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-primary/15 pb-5">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-primary/75">
                  Program Brief
                </p>
                <h2 className="mt-2 font-display text-2xl text-foreground md:text-3xl">
                  Investment Mandate
                </h2>
              </div>
              <GovSeal size="sm" />
            </div>

            <div className="divide-y divide-primary/10">
              {programs.map((program, i) => (
                <div key={program.name} className="flex items-center gap-3 py-3.5">
                  <span className="font-mono text-[9px] tracking-[0.2em] text-primary/60">
                    0{i + 1}
                  </span>
                  <program.icon className="h-4 w-4 text-primary/80" strokeWidth={1.6} />
                  <span className="flex-1 text-xs font-medium text-foreground md:text-sm">
                    {program.name}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                    {program.tag}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 border border-primary/15 bg-primary/5 p-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-primary/75">
                Oversight
              </p>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                Programs are operated by Horizon Legacy Trust and Finova AI. Every allocation is reviewed, recorded, and reported through one secure portfolio dashboard.
              </p>
            </div>
          </motion.div>
        </div>

        <p className="mt-8 text-[10px] text-muted-foreground/60 md:text-xs">
          Government backing applies to eligible programs only.
        </p>
      </div>
    </section>
  );
};

export default HeroSection;
