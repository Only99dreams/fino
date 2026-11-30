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
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-10 md:mb-16 max-w-2xl text-center"
        >
          <p className="mb-2 md:mb-3 text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] text-primary">Simple Process</p>
          <h2 className="mb-3 md:mb-4 font-display text-3xl md:text-4xl lg:text-5xl font-bold">
            How It <span className="text-gradient-gold">Works</span>
          </h2>
          <p className="text-muted-foreground text-sm md:text-lg">
            Start investing in government-backed programs in four simple steps
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-4 md:gap-8 lg:grid-cols-4">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              className="group relative text-center"
            >
              <div className="mx-auto mb-3 md:mb-5 flex h-12 w-12 md:h-16 md:w-16 items-center justify-center rounded-xl md:rounded-2xl bg-gradient-gold shadow-gold transition-all duration-500 group-hover:shadow-gold-intense group-hover:scale-110">
                <step.icon className="h-5 w-5 md:h-7 md:w-7 text-primary-foreground" />
              </div>
              <div className="mb-1.5 md:mb-2 inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-2 md:px-3 py-0.5 text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-primary">
                Step {i + 1}
              </div>
              <h3 className="mb-1 md:mb-2 text-sm md:text-lg font-bold text-foreground">{step.title}</h3>
              <p className="text-xs md:text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
