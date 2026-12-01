import { Mail, MessageSquare, Shield, Globe, ArrowRight, Users } from "lucide-react";
import { Link } from "react-router-dom";
import GovSeal from "./GovSeal";

const Footer = () => (
  <footer className="relative border-t border-primary/20 bg-gradient-card pt-12 md:pt-16 pb-8 md:pb-10">
    <div className="pointer-events-none absolute inset-0 bg-official-grid opacity-25" />
    <div className="official-divider absolute top-0 left-0 right-0" />

    <div className="container relative z-10 mx-auto px-4">
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-4">
        <div className="col-span-2 lg:col-span-1">
          <Link to="/" className="mb-5 flex items-center gap-3">
            <GovSeal size="md" />
            <span className="flex flex-col leading-none">
              <span className="hidden font-mono text-[8px] uppercase tracking-[0.26em] text-primary/70 sm:block">
                Investment Portal
              </span>
              <span className="mt-1 font-display text-xl font-semibold tracking-tight">
                Finova<span className="text-primary">AI</span>
              </span>
            </span>
          </Link>
          <p className="mb-5 max-w-sm text-xs leading-relaxed text-muted-foreground md:text-sm">
            Government-backed investment programs operated by Horizon Legacy Trust and Finova AI, with AI-assisted portfolio monitoring, transparent reporting, and disciplined oversight.
          </p>
          <div className="inline-flex items-center gap-2 border border-primary/15 bg-primary/5 px-3 py-2 text-xs text-primary">
            <Shield className="h-3.5 w-3.5" strokeWidth={1.6} />
            <span className="font-medium tracking-wide">Secure USDT TRC20 Payments</span>
          </div>
        </div>

        <div>
          <h4 className="section-label mb-5">Quick Links</h4>
          <ul className="space-y-3">
            {[
              { to: "/", label: "Home" },
              { to: "/dashboard", label: "Portfolio Dashboard" },
              { to: "/deposit", label: "Invest Now" },
              { to: "/auth", label: "Sign In / Sign Up" },
            ].map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="group flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-primary md:text-sm">
                  <ArrowRight className="h-3 w-3 text-primary opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="section-label mb-5">Programs We Offer</h4>
          <ul className="space-y-3">
            {[
              { label: "Treasury Instruments", desc: "Short duration" },
              { label: "Public Infrastructure", desc: "Long term" },
              { label: "Sovereign Allocations", desc: "Diversified" },
              { label: "Government-linked Assets", desc: "Curated" },
            ].map((item, i) => (
              <li key={i} className="text-xs md:text-sm">
                <div className="font-medium text-foreground">{item.label}</div>
                <div className="mono-label mt-1">{item.desc}</div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="section-label mb-5">Contact & Info</h4>
          <ul className="space-y-3">
            <li className="flex items-start gap-2 text-xs text-muted-foreground md:text-sm">
              <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={1.6} />
              <span>support@finovaai.com</span>
            </li>
            <li className="flex items-start gap-2 text-xs text-muted-foreground md:text-sm">
              <MessageSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={1.6} />
              <span>Curated government-linked mandates</span>
            </li>
            <li className="flex items-start gap-2 text-xs text-muted-foreground md:text-sm">
              <Globe className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={1.6} />
              <span>Worldwide access, 24/7 monitoring</span>
            </li>
            <li className="flex items-start gap-2 text-xs text-muted-foreground md:text-sm">
              <Users className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" strokeWidth={1.6} />
              <span>5% referral bonus on deposits</span>
            </li>
          </ul>
          <div className="mt-5 border border-primary/15 bg-primary/5 p-4">
            <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-primary/75">Your Share</p>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              You keep <span className="font-semibold text-primary">70%</span> of program returns. Platform fees are 30%.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-4 border border-primary/20 bg-primary/5 px-5 py-5 md:mt-12 md:flex-row md:px-7">
        <div>
          <p className="section-label">Program Operator</p>
          <p className="mt-1 font-display text-xl text-foreground md:text-2xl">Horizon Legacy Trust</p>
        </div>
        <p className="max-w-md text-center text-xs leading-relaxed text-muted-foreground md:text-right">
          Trustee and operator of the investment programs, delivered in partnership with Finova AI.
        </p>
      </div>

      <div className="mt-12 flex flex-col gap-4 border-t border-primary/15 pt-6 md:mt-14 md:flex-row md:items-center md:justify-between md:pt-8">
        <p className="text-[10px] text-muted-foreground/70 md:text-xs">
          © 2022 Horizon Legacy Trust and Finova AI. All rights reserved.
        </p>
        <p className="max-w-2xl text-[10px] leading-relaxed text-muted-foreground/70 md:text-right md:text-xs">
          <span className="font-semibold text-foreground/60">Disclaimer:</span> Government backing applies to eligible programs only and does not guarantee returns. Past performance does not guarantee future results.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
