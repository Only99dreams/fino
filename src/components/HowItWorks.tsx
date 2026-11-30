import { motion } from "framer-motion";
import { Landmark, Upload, ShieldCheck, ChartNoAxesCombined } from "lucide-react";

const steps = [
  {
    icon: Landmark,
    title: "Choose a Program",
    desc: "Choose Treasury Instruments, Public Infrastructure, Sovereign Allocations, or a curated Government-linked Assets mandate.",
  },
  {
    icon: Upload,
    title: "Fund Your Account",
    desc: "Send USDT (TRC20) and upload proof of payment. Our team verifies every deposit.",
  },
  {
    icon: ShieldCheck,
    title: "Allocation Goes Live",
    desc: "Your capital is allocated across vetted public-sector instruments, monitored with AI assistance.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Track & Withdraw",
    desc: "Follow performance in real time and request withdrawal of your share of the returns.",
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="relative py-16 md:py-28 bg-background">
      <div className="pointer-events-none absolute inset-0 bg-official-rules opacity-25" />
      <div className="official-divider absolute top-0 left-0 right-0" />

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-10 max-w-2xl text-center md:mb-16"
        >
          <div className="mx-auto mb-4 h-px w-16 bg-primary/60" />
          <p className="section-label">Investment Process</p>
          <h2 className="mt-4 font-display text-3xl text-foreground md:text-4xl lg:text-5xl">
            How It Works
          </h2>
          <p className="mt-4 text-sm text-muted-foreground md:text-base">
            A clear, four-step process from selection to reporting
          </p>
        </motion.div>

        <div className="relative mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-[52px] hidden h-px bg-primary/20 lg:block" />
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="institution-card relative p-5 md:p-6"
            >
              <div className="flex items-center justify-between">
                <div className="institution-icon">
                  <step.icon className="h-5 w-5" strokeWidth={1.6} />
                </div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-primary/60">
                  0{i + 1}
                </span>
              </div>
              <div className="mt-6 font-mono text-[9px] uppercase tracking-[0.24em] text-primary/70">
                Step {i + 1}
              </div>
              <h3 className="mt-2 font-display text-lg text-foreground">{step.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground md:text-sm">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
