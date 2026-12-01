import { motion } from "framer-motion";
import { BadgeCheck, Landmark, ShieldCheck } from "lucide-react";

const pillars = [
  { icon: Landmark, label: "Trust Stewardship" },
  { icon: ShieldCheck, label: "Program Oversight" },
  { icon: BadgeCheck, label: "Transparent Reporting" },
];

const ProgramOperator = () => (
  <section id="operator" className="relative overflow-hidden border-y border-primary/25 bg-gradient-luxury py-14 md:py-20">
    <div className="pointer-events-none absolute inset-0 bg-official-grid opacity-30" />
    <div className="official-divider absolute top-0 left-0 right-0" />

    <div className="container relative z-10 mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-5xl"
      >
        <div className="mb-8 text-center">
          <p className="section-label">The Organization Behind the Programs</p>
          <h2 className="mt-3 font-display text-3xl leading-tight text-foreground md:text-5xl">
            Horizon Legacy Trust
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
            Program operator and trustee, working in partnership with Finova AI to deliver disciplined,
            transparent access to government-linked investment programs.
          </p>
        </div>

        <div className="institution-card flex flex-col items-center gap-6 px-5 py-6 md:flex-row md:justify-between md:px-8">
          <div className="flex items-center gap-4">
            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/5 text-primary md:h-20 md:w-20">
              <span className="absolute inset-[4px] rounded-full border border-dashed border-primary/25" />
              <Landmark className="h-7 w-7 md:h-9 md:w-9" strokeWidth={1.3} />
            </div>
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-primary/75">
                Operated by
              </p>
              <p className="mt-1 font-display text-lg text-foreground md:text-2xl">
                Horizon Legacy Trust
              </p>
              <p className="mono-label mt-1 normal-case tracking-[0.08em]">
                with Finova AI
              </p>
            </div>
          </div>

          <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3 md:w-auto md:min-w-[420px]">
            {pillars.map((pillar) => (
              <div key={pillar.label} className="flex items-center gap-2 border border-primary/15 bg-primary/5 px-3 py-2.5">
                <pillar.icon className="h-4 w-4 shrink-0 text-primary" strokeWidth={1.6} />
                <span className="text-[11px] font-medium text-foreground">{pillar.label}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  </section>
);

export default ProgramOperator;
