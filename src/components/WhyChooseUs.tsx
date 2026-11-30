import { motion } from "framer-motion";
import { Landmark, Shield, Bot, Globe, Lock, Headphones } from "lucide-react";

const features = [
  {
    icon: Landmark,
    title: "Government-Backed Programs",
    desc: "Access investment programs linked to sovereign and public-sector instruments.",
  },
  {
    icon: Shield,
    title: "Stability Focus",
    desc: "A capital-preservation mindset with diversified exposure across eligible programs.",
  },
  {
    icon: Bot,
    title: "AI-Assisted Monitoring",
    desc: "Intelligent tools help track allocations and surface changes in your portfolio.",
  },
  {
    icon: Globe,
    title: "Diversified Exposure",
    desc: "Choose from Treasury Instruments, Public Infrastructure, Sovereign Allocations, and curated Government-linked Assets.",
  },
  {
    icon: Lock,
    title: "Transparent Reporting",
    desc: "See deposits, allocations, and returns in a single, easy-to-follow dashboard.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    desc: "Account managers for premium programs and tailored investment plans on request.",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="why-us" className="relative py-16 md:py-28 bg-gradient-luxury">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-10 md:mb-16 max-w-2xl text-center"
        >
          <p className="mb-2 md:mb-3 text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] text-primary">Our Edge</p>
          <h2 className="mb-3 md:mb-4 font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Why Choose <span className="text-gradient-gold">FinovaAI</span>
          </h2>
          <p className="text-sm md:text-lg text-muted-foreground px-2">
            Public-sector stability, with intelligent portfolio oversight
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-3 md:gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group rounded-xl md:rounded-2xl border border-border/50 bg-gradient-card p-5 md:p-7 shadow-card transition-all duration-500 hover:border-primary/20 hover:shadow-gold"
            >
              <div className="mb-3 md:mb-5 flex h-10 w-10 md:h-12 md:w-12 items-center justify-center rounded-lg md:rounded-xl bg-primary/8 transition-all duration-500 group-hover:bg-gradient-gold group-hover:shadow-gold">
                <feature.icon className="h-5 w-5 md:h-6 md:w-6 text-primary group-hover:text-primary-foreground transition-colors duration-500" />
              </div>
              <h3 className="mb-1.5 md:mb-2 text-base md:text-lg font-bold text-foreground">{feature.title}</h3>
              <p className="text-xs md:text-sm leading-relaxed text-muted-foreground">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
