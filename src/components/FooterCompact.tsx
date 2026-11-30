import { Landmark } from "lucide-react";
import { Link } from "react-router-dom";

const FooterCompact = () => (
  <footer className="border-t border-border/30 bg-gradient-card py-6">
    <div className="container mx-auto flex flex-col items-center gap-3 px-4 sm:flex-row sm:justify-between">
      <Link to="/" className="flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-gold">
          <Landmark className="h-4 w-4 text-primary-foreground" />
        </div>
        <span className="text-sm font-bold tracking-tight">
          <span className="text-gradient-gold">Finova</span>
          <span className="text-foreground">AI</span>
        </span>
      </Link>
      <p className="text-xs text-muted-foreground/70">
        © 2022 FinovaAI. Government-backed investment programs.
      </p>
    </div>
  </footer>
);

export default FooterCompact;
