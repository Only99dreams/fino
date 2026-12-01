import { Link } from "react-router-dom";
import GovSeal from "./GovSeal";

const FooterCompact = () => (
  <footer className="border-t border-primary/20 bg-gradient-card py-6">
    <div className="container mx-auto flex flex-col items-center gap-3 px-4 sm:flex-row sm:justify-between">
      <Link to="/" className="flex items-center gap-2.5">
        <GovSeal size="sm" />
        <span className="flex flex-col leading-none">
          <span className="font-mono text-[8px] uppercase tracking-[0.22em] text-primary/70">
            Investment Portal
          </span>
          <span className="mt-1 font-display text-sm font-semibold">
            Finova<span className="text-primary">AI</span>
          </span>
        </span>
      </Link>
      <p className="text-center text-xs leading-relaxed text-muted-foreground/70 md:text-left">
        © 1970 Horizon Legacy Trust and Finova AI. Government-backed investment programs.
      </p>
    </div>
  </footer>
);

export default FooterCompact;
