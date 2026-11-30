import { motion } from "framer-motion";
import { Check, Landmark, Building2, ShieldCheck, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";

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
      accent: "border-border/50",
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
      accent: "border-primary/40",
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
      accent: "border-border/50",
      tag: "Diversified",
    },
  ];

  if (loading) return null;

  return (
    <section id="plans" className="relative py-16 md:py-28 bg-gradient-luxury">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] md:w-[600px] h-[300px] md:h-[400px] rounded-full bg-primary/3 blur-[150px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-10 md:mb-16 max-w-2xl text-center"
        >
          <p className="mb-2 md:mb-3 text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] text-primary">Investment Programs</p>
          <h2 className="mb-3 md:mb-4 font-display text-3xl md:text-4xl lg:text-5xl font-bold">
            <span className="text-gradient-gold">Government-Backed</span>{" "}
            <span className="text-foreground">Portfolios</span>
          </h2>
          <p className="text-muted-foreground text-sm md:text-lg px-2">
            Choose a program, fund your account, and track your portfolio — with AI-assisted monitoring working behind the scenes.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 md:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className={`group relative overflow-hidden rounded-xl md:rounded-2xl border ${plan.accent} p-6 md:p-8 shadow-card transition-all duration-500 hover:shadow-gold hover:border-primary/30 ${
                plan.popular
                  ? "bg-gradient-card glow-gold sm:scale-[1.02]"
                  : "bg-gradient-card"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
              )}
              <div className="absolute top-3 right-3 md:top-4 md:right-4 rounded-full bg-gradient-gold px-2.5 md:px-3 py-0.5 md:py-1 text-[9px] md:text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                {plan.tag}
              </div>
              <plan.icon className={`mb-3 md:mb-4 h-7 w-7 md:h-9 md:w-9 ${plan.popular ? "text-primary" : "text-muted-foreground"} transition-colors group-hover:text-primary`} />
              <h3 className="mb-0.5 text-base md:text-lg font-bold text-foreground">{plan.name}</h3>
              <p className="mb-3 text-[11px] md:text-xs text-muted-foreground leading-snug">{plan.description}</p>
              <div className="mb-4 md:mb-6 font-display text-3xl md:text-4xl font-bold text-gradient-gold">
                {plan.amount}
                <span className="ml-1 text-xs md:text-sm font-medium text-muted-foreground">min</span>
              </div>
              <ul className="mb-6 md:mb-8 space-y-2.5 md:space-y-3">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 md:gap-2.5 text-xs md:text-sm text-muted-foreground">
                    <Check className="h-3.5 w-3.5 md:h-4 md:w-4 text-profit-green flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <Link to="/deposit">
                <Button
                  className={`w-full font-semibold transition-all duration-300 ${
                    plan.popular
                      ? "bg-gradient-gold text-primary-foreground hover:opacity-90 shadow-gold"
                      : "bg-secondary text-foreground hover:bg-secondary/80 hover:text-primary"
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
          className="mx-auto mt-8 md:mt-10 max-w-md text-center"
        >
          <div className="rounded-xl md:rounded-2xl border border-border/50 bg-gradient-card p-5 md:p-6">
            <div className="mb-2 inline-flex rounded-full border border-primary/20 bg-primary/5 px-3 py-0.5 text-[9px] font-bold uppercase tracking-wider text-primary">
              Curated
            </div>
            <MessageSquare className="mx-auto mb-2 md:mb-3 h-5 w-5 md:h-6 md:w-6 text-primary" />
            <h4 className="mb-1 text-sm md:text-base font-semibold text-foreground">
              {settings.curated_program_name || "Government-linked Assets"}
            </h4>
            <p className="mb-3 md:mb-4 text-xs md:text-sm text-muted-foreground">
              {settings.curated_program_description || "Curated, tailored exposure to government-linked assets. Talk to our team for a bespoke mandate."}
            </p>
            <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/10 text-sm">
              Contact Us
            </Button>
          </div>
        </motion.div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-[10px] md:text-xs text-muted-foreground/60">
          Government backing applies to eligible programs only and does not guarantee returns. Capital is at risk.
        </p>
      </div>
    </section>
  );
};

export default InvestmentPlans;
