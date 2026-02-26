import { motion } from "framer-motion";
import { Check, Crown, Star, Gem, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";

const InvestmentPlans = () => {
  const { settings, loading } = usePlatformSettings();

  const plans = [
    {
      name: settings.plan_1_name || "Starter",
      amount: `$${Number(settings.plan_1_amount || 1000).toLocaleString()}`,
      description: settings.plan_1_description || "",
      icon: Star,
      features: [
        "AI trades Gold, Oil & Tech",
        "70–100% monthly returns",
        `You keep ${settings.profit_split_user || "70"}% of profits`,
        "Real-time portfolio dashboard",
        "5% referral bonus",
      ],
      popular: false,
      accent: "border-border/50",
    },
    {
      name: settings.plan_2_name || "Growth",
      amount: `$${Number(settings.plan_2_amount || 2500).toLocaleString()}`,
      description: settings.plan_2_description || "",
      icon: Crown,
      features: [
        "Everything in Starter",
        "Priority AI allocation",
        "70–100% monthly returns",
        "Dedicated account manager",
        "Enhanced referral bonus",
      ],
      popular: true,
      accent: "border-primary/40",
    },
    {
      name: settings.plan_3_name || "Premium",
      amount: `$${Number(settings.plan_3_amount || 5000).toLocaleString()}`,
      description: settings.plan_3_description || "",
      icon: Gem,
      features: [
        "Everything in Growth",
        "Maximum AI allocation",
        "70–100% monthly returns",
        "VIP concierge support",
        "Highest referral tier",
      ],
      popular: false,
      accent: "border-border/50",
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
          <p className="mb-2 md:mb-3 text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] text-primary">Select Your Tier</p>
          <h2 className="mb-3 md:mb-4 font-display text-3xl md:text-4xl lg:text-5xl font-bold">
            <span className="text-gradient-gold">Investment</span>{" "}
            <span className="text-foreground">Plans</span>
          </h2>
          <p className="text-muted-foreground text-sm md:text-lg px-2">
            Every plan includes AI-powered trading across Gold, Oil & Tech markets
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
              {plan.popular && (
                <div className="absolute top-3 right-3 md:top-4 md:right-4 rounded-full bg-gradient-gold px-2.5 md:px-3 py-0.5 md:py-1 text-[9px] md:text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                  Most Popular
                </div>
              )}
              <plan.icon className={`mb-4 md:mb-5 h-6 w-6 md:h-8 md:w-8 ${plan.popular ? "text-primary" : "text-muted-foreground"} transition-colors group-hover:text-primary`} />
              <h3 className="mb-1 text-base md:text-lg font-bold text-foreground">{plan.name}</h3>
              <div className="mb-4 md:mb-6 font-display text-3xl md:text-4xl font-bold text-gradient-gold">{plan.amount}</div>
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
                  Invest Now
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
            <MessageSquare className="mx-auto mb-2 md:mb-3 h-5 w-5 md:h-6 md:w-6 text-primary" />
            <h4 className="mb-1 text-sm md:text-base font-semibold text-foreground">Custom Investment</h4>
            <p className="mb-3 md:mb-4 text-xs md:text-sm text-muted-foreground">Want to invest a different amount? Message us directly.</p>
            <Button variant="outline" className="border-primary/30 text-primary hover:bg-primary/10 text-sm">
              Contact Us
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default InvestmentPlans;
