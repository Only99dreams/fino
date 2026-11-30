import { motion } from "framer-motion";
import { Check, Landmark, Building2, ShieldCheck, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";
import GovSeal from "./GovSeal";

const InvestmentPlans = () => {
  const { settings, loading } = usePlatformSettings();

  const plans = [
    {
      name: settings.plan_1_name || "Treasury Instruments",
      amount: `$${Number(settings.plan_1_amount || 5000).toLocaleString()}`,
      description: settings.plan_1_description || "Short duration exposure to government-backed treasury instruments with transparent reporting.",
      icon: Landmark,
      features: [
        "Short duration treasury instruments",
        "Government-backed exposure",
        `You keep ${settings.profit_split_user || "70"}% of returns`,
        "Real-time portfolio dashboard",
        "5% referral bonus",
      ],
      popular: false,
      tag: "Short duration",
    },
    {
      name: settings.plan_2_name || "Public Infrastructure",
      amount: `$${Number(settings.plan_2_amount || 10000).toLocaleString()}`,
      description: settings.plan_2_description || "Long term allocation across public infrastructure and treasury instruments.",
      icon: Building2,
      features: [
        "Everything in Treasury Instruments",
        "Long term infrastructure allocation",
        "AI-assisted monitoring",
        "Dedicated account manager",
        "Enhanced referral bonus",
      ],
      popular: true,
      tag: "Long term",
    },
    {
      name: settings.plan_3_name || "Sovereign Allocations",
      amount: `$${Number(settings.plan_3_amount || 30000).toLocaleString()}`,
      description: settings.plan_3_description || "Diversified access to a broader mix of government-backed sovereign opportunities.",
      icon: ShieldCheck,
      features: [
        "Everything in Public Infrastructure",
        "Diversified sovereign allocations",
        "Maximum program allocation",
        "VIP concierge support",
        "Highest referral tier",
      ],
      popular: false,
      tag: "Diversified",
    },
  ];

  if (loading) return null;

  return (
    <section id="plans" className="relative py-16 md:py-28 bg-gradient-luxury">
      <div className="pointer-events-none absolute inset-0 bg-official-grid opacity-40" />
      <div className="official-divider absolute top-0 left-0 right-0" />

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-10 max-w-2xl text-center md:mb-16"
        >
          <div className="mx-auto mb-4 h-px w-16 bg-primary/60" />
          <p className="section-label">Investment Programs</p>
          <h2 className="mt-4 font-display text-3xl text-foreground md:text-4xl lg:text-5xl">
            Government-backed portfolios
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
            Choose a program, fund your account, and track your portfolio — with AI-assisted monitoring working behind the scenes.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`institution-card flex flex-col p-5 transition-all duration-300 hover:border-primary/40 md:p-7 ${
                plan.popular ? "border-primary/35 bg-card/85" : ""
              }`}
            >
              <div className="mb-6 flex items-center justify-between gap-3">
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-primary/70">
                  Program 0{i + 1}
                </span>
                <span className="rounded-sm border border-primary/25 bg-primary/5 px-2 py-1 font-mono text-[8px] font-semibold uppercase tracking-[0.16em] text-primary md:text-[9px]">
                  {plan.tag}
                </span>
              </div>

              <div className="institution-icon mb-5">
                <plan.icon className="h-5 w-5" strokeWidth={1.6} />
              </div>

              <h3 className="font-display text-xl text-foreground">{plan.name}</h3>
              <p className="mt-2 min-h-[42px] text-xs leading-relaxed text-muted-foreground md:text-sm">
                {plan.description}
              </p>

              <div className="my-6 border-y border-primary/10 py-4">
                <div className="font-display text-3xl font-semibold text-foreground md:text-4xl">
                  {plan.amount}
                </div>
                <div className="mono-label mt-1.5">Minimum allocation</div>
              </div>

              <ul className="mb-7 flex-1 space-y-2.5">
                {plan.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-xs leading-relaxed text-muted-foreground md:text-sm">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={2} />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link to="/deposit">
                <Button
                  className={`w-full font-semibold ${
                    plan.popular
                      ? "bg-primary text-primary-foreground shadow-gold hover:bg-primary/90"
                      : "border border-primary/20 bg-transparent text-primary hover:bg-primary/5"
                  }`}
                >
                  <Landmark className="mr-2 h-4 w-4" />
                  Choose Program
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mx-auto mt-6 max-w-3xl"
        >
          <div className="institution-card flex flex-col items-center gap-4 p-6 text-center md:flex-row md:gap-6 md:p-7 md:text-left">
            <GovSeal size="md" />
            <div className="flex-1">
              <div className="mb-2 flex items-center justify-center gap-2 md:justify-start">
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-primary/70">Bespoke mandate</span>
                <span className="h-px w-8 bg-primary/30" />
                <span className="font-mono text-[9px] uppercase tracking-[0.24em] text-primary/70">Curated</span>
              </div>
              <h4 className="font-display text-xl text-foreground">
                {settings.curated_program_name || "Government-linked Assets"}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground md:text-sm">
                {settings.curated_program_description || "Curated, tailored exposure to government-linked assets. Talk to our team for a bespoke mandate."}
              </p>
            </div>
            <Button variant="outline" className="border-primary/25 text-primary hover:bg-primary/5">
              <MessageSquare className="mr-2 h-4 w-4" />
              Contact Us
            </Button>
          </div>
        </motion.div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-[10px] leading-relaxed text-muted-foreground/60 md:text-xs">
          Government backing applies to eligible programs only and does not guarantee returns. Capital is at risk.
        </p>
      </div>
    </section>
  );
};

export default InvestmentPlans;
