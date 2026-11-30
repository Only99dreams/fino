import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "James K.",
    location: "New York, USA",
    plan: "Treasury Instruments · $5,000",
    quote: "The short duration treasury program gave me confidence. Distributions are predictable and the dashboard shows exactly where my capital is allocated.",
    growth: "+$1,240",
    stars: 5,
  },
  {
    name: "Stephen O.",
    location: "Edinburgh, UK",
    plan: "Public Infrastructure · $10,000",
    quote: "The long term infrastructure allocation is easy to follow. Reporting is clear and withdrawals have been straightforward.",
    growth: "+$2,460",
    stars: 5,
  },
  {
    name: "Chen W.",
    location: "Singapore",
    plan: "Sovereign Allocations · $30,000",
    quote: "The diversified sovereign allocation gave me broader exposure than I expected, with a transparent structure I can actually understand.",
    growth: "+$6,320",
    stars: 5,
  },
  {
    name: "Sofia M.",
    location: "Madrid, Spain",
    plan: "Government-linked Assets · Curated",
    quote: "We asked for a curated government-linked mandate. The team structured it around our requirements and the monitoring has been excellent.",
    growth: "+$4,180",
    stars: 5,
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="relative py-16 md:py-28 bg-background">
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
          <p className="mb-2 md:mb-3 text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] text-primary">Investor Perspectives</p>
          <h2 className="mb-3 md:mb-4 font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground">
            Investor <span className="text-gradient-gold">Success Stories</span>
          </h2>
          <p className="text-sm md:text-lg text-muted-foreground px-2">
            Perspectives from investors using our government-backed programs
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 md:gap-6 sm:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative overflow-hidden rounded-xl md:rounded-2xl border border-border/50 bg-gradient-card p-5 md:p-7 shadow-card transition-all duration-500 hover:border-primary/20 hover:shadow-gold"
            >
              <Quote className="absolute top-4 right-4 md:top-6 md:right-6 h-6 w-6 md:h-8 md:w-8 text-primary/5" />
              <div className="mb-3 md:mb-4 flex gap-0.5">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <Star key={j} className="h-3.5 w-3.5 md:h-4 md:w-4 fill-primary text-primary" />
                ))}
              </div>
              <p className="mb-4 md:mb-6 text-xs md:text-sm leading-relaxed text-muted-foreground italic">
                "{t.quote}"
              </p>
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs md:text-sm font-bold text-foreground">{t.name}</div>
                  <div className="text-[10px] md:text-xs text-muted-foreground">{t.location} · {t.plan}</div>
                </div>
                <div className="flex-shrink-0 rounded-lg border border-profit-green/20 bg-profit-green/5 px-2.5 md:px-3 py-1 md:py-1.5 text-center">
                  <div className="font-mono text-xs md:text-sm font-bold text-profit-green">{t.growth}</div>
                  <div className="text-[8px] md:text-[9px] uppercase tracking-wider text-muted-foreground">Portfolio growth</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-6 text-center text-[10px] md:text-xs text-muted-foreground/60">
          Illustrative investor examples. Individual results vary; government backing does not guarantee returns.
        </p>
      </div>
    </section>
  );
};

export default Testimonials;
