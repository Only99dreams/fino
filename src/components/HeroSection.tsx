import { motion } from "framer-motion";
import { ArrowRight, Bot, Landmark, ShieldCheck, TrendingUp, Users, LogIn } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

const HeroSection = () => {
  const { user } = useAuth();

  return (
    <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-gradient-hero pt-28 md:pt-28">
      {/* Multi-layer ambient effects */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[800px] h-[300px] md:h-[800px] rounded-full bg-primary/4 blur-[120px] md:blur-[180px]" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        <div className="absolute inset-0 opacity-[0.02]" style={{
          backgroundImage: `linear-gradient(hsl(40 72% 52%) 1px, transparent 1px), linear-gradient(90deg, hsl(40 72% 52%) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }} />
      </div>

      <div className="container relative z-10 mx-auto px-4 py-12 md:py-20">
        <div className="mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-6 md:mb-8 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 md:px-5 py-2 text-xs md:text-sm font-medium text-primary backdrop-blur-sm">
              <Landmark className="h-3.5 w-3.5 md:h-4 md:w-4" />
              <span className="tracking-wide">Government-Backed Investment Programs</span>
              <span className="ml-1 h-1.5 w-1.5 rounded-full bg-profit-green animate-pulse" />
            </div>

            <h1 className="mb-3 md:mb-6 font-display text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.08] tracking-tight">
              <span className="text-foreground">Government-Backed</span>
              <br />
              <span className="text-gradient-gold-shimmer">Investments</span>
            </h1>

            <p className="mx-auto mb-8 md:mb-10 max-w-2xl text-base md:text-lg lg:text-xl leading-relaxed text-muted-foreground px-2">
              Invest in <span className="text-primary font-medium">public-sector and sovereign programs</span> with
              {" "}<span className="text-profit-green font-medium">AI-assisted monitoring</span> and transparent reporting
              at every step.
            </p>

            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              {user ? (
                <>
                  <Link to="/deposit">
                    <Button size="lg" className="w-full sm:w-auto bg-gradient-gold text-primary-foreground font-bold text-base px-8 md:px-10 py-5 md:py-6 shadow-gold-intense glow-gold hover:opacity-90 transition-all duration-300 hover:scale-[1.02]">
                      Begin Investing
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link to="/dashboard">
                    <Button size="lg" variant="outline" className="w-full sm:w-auto border-border/50 text-foreground font-medium text-base px-8 md:px-10 py-5 md:py-6 hover:bg-secondary/50 hover:border-primary/30 transition-all duration-300">
                      View Portfolio
                    </Button>
                  </Link>
                </>
              ) : (
                <>
                  <Link to="/auth">
                    <Button size="lg" className="w-full sm:w-auto bg-gradient-gold text-primary-foreground font-bold text-base px-8 md:px-10 py-5 md:py-6 shadow-gold-intense glow-gold hover:opacity-90 transition-all duration-300 hover:scale-[1.02]">
                      Get Started Free
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link to="/auth">
                    <Button size="lg" variant="outline" className="w-full sm:w-auto border-border/50 text-foreground font-medium text-base px-8 md:px-10 py-5 md:py-6 hover:bg-secondary/50 hover:border-primary/30 transition-all duration-300">
                      <LogIn className="mr-2 h-4 w-4" />
                      Log In
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </motion.div>

          {/* Program highlights */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 md:mt-24 grid grid-cols-2 gap-2 md:gap-4 lg:grid-cols-4"
          >
            {[
              { icon: ShieldCheck, label: "Program Backing", value: "Government", color: "text-profit-green" },
              { icon: TrendingUp, label: "Your Share", value: "70%", color: "text-primary" },
              { icon: Bot, label: "Portfolio Monitoring", value: "24/7 AI", color: "text-foreground" },
              { icon: Users, label: "Active Investors", value: "2,400+", color: "text-primary" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="group rounded-xl md:rounded-2xl border border-border/50 bg-gradient-card p-4 md:p-6 shadow-card transition-all duration-500 hover:border-primary/20 hover:shadow-gold"
              >
                <stat.icon className="mb-2 md:mb-3 h-4 w-4 md:h-5 md:w-5 text-primary/60 transition-colors group-hover:text-primary" />
                <div className={`text-xl md:text-2xl font-bold tracking-tight ${stat.color}`}>{stat.value}</div>
                <div className="text-[10px] md:text-xs font-medium uppercase tracking-widest text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          <p className="mt-4 text-[10px] md:text-xs text-muted-foreground/60">
            Government backing applies to eligible programs only. Investing involves risk.
          </p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
