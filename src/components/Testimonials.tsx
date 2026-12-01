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
    name: "Amara N.",
    location: "London, UK",
    plan: "Public Infrastructure · $10,000",
    quote: "I scaled into the $10,000 infrastructure tier after starting smaller. The quarterly project milestones and reporting make the longer horizon easy to hold.",
    growth: "+$2,310",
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
    name: "Daniel R.",
    location: "Toronto, Canada",
    plan: "Sovereign Allocations · $30,000",
    quote: "At the $30,000 sovereign tier I wanted a single consolidated view across allocations. The dashboard and statement reporting deliver exactly that.",
    growth: "+$6,080",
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
      <div className="official-divider absolute top-0 left-0 right-0" />

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mb-10 max-w-2xl text-center md:mb-16"
        >
          <div className="mx-auto mb-4 h-px w-16 bg-primary/60" />
          <p className="section-label">Investor Perspectives</p>
          <h2 className="mt-4 font-display text-3xl text-foreground md:text-4xl lg:text-5xl">
            Investor Success Stories
          </h2>
          <p className="mt-4 text-sm text-muted-foreground md:text-base">
            Perspectives from investors using our government-backed programs
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="institution-card overflow-hidden p-5 md:p-7"
            >
              <div className="absolute inset-y-0 left-0 w-px bg-primary/40" />
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-1">
                  {Array.from({ length: t.stars }).map((_, j) => (
                    <Star key={j} className="h-3.5 w-3.5 fill-primary text-primary" />
                  ))}
                </div>
                <Quote className="h-6 w-6 text-primary/15" />
              </div>

              <p className="mt-5 font-display text-base font-medium leading-relaxed text-foreground/90 md:text-lg">
                “{t.quote}”
              </p>

              <div className="mt-6 flex flex-col gap-4 border-t border-primary/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-foreground">{t.name}</div>
                  <div className="mono-label mt-1.5 normal-case tracking-[0.08em]">
                    {t.location} · {t.plan}
                  </div>
                </div>
                <div className="flex-shrink-0 border border-primary/15 bg-primary/5 px-3 py-2 text-center">
                  <div className="font-mono text-sm font-semibold text-primary">{t.growth}</div>
                  <div className="mono-label mt-1">Portfolio growth</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-6 text-center text-[10px] leading-relaxed text-muted-foreground/60 md:text-xs">
          Illustrative investor examples. Individual results vary; government backing does not guarantee returns.
        </p>
      </div>
    </section>
  );
};

export default Testimonials;
