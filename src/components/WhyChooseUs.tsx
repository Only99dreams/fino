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
      <div className="pointer-events-none absolute inset-0 bg-official-grid opacity-35" />
      <div className="official-divider absolute top-0 left-0 right-0" />

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-10 max-w-2xl text-center md:mb-16"
        >
          <div className="mx-auto mb-4 h-px w-16 bg-primary/60" />
          <p className="section-label">Our Edge</p>
          <h2 className="mt-4 font-display text-3xl text-foreground md:text-4xl lg:text-5xl">
            Why Choose FinovaAI
          </h2>
          <p className="mt-4 text-sm text-muted-foreground md:text-base">
            Public-sector stability, with intelligent portfolio oversight
          </p>
          <p className="mt-2 text-[11px] text-muted-foreground/70">
            Programs operated by Horizon Legacy Trust in partnership with Finova AI.
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="institution-card p-5 transition-colors duration-300 hover:border-primary/35 md:p-7"
            >
              <div className="institution-icon mb-5">
                <feature.icon className="h-5 w-5" strokeWidth={1.6} />
              </div>
              <h3 className="font-display text-lg text-foreground">{feature.title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground md:text-sm">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
