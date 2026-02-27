import { TrendingUp, Mail, MessageSquare, Shield, Globe, ArrowRight, Users } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="relative border-t border-border/30 bg-gradient-card pt-12 md:pt-20 pb-8 md:pb-10">
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/15 to-transparent" />
    </div>

    <div className="container relative z-10 mx-auto px-4">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-12 lg:grid-cols-4">
        {/* Brand */}
        <div className="col-span-2 lg:col-span-1">
          <Link to="/" className="mb-4 md:mb-5 flex items-center gap-2">
            <div className="flex h-9 w-9 md:h-10 md:w-10 items-center justify-center rounded-xl bg-gradient-gold shadow-gold">
              <TrendingUp className="h-4 w-4 md:h-5 md:w-5 text-primary-foreground" />
            </div>
            <span className="text-lg md:text-xl font-bold tracking-tight">
              <span className="text-gradient-gold">Finova</span>
              <span className="text-foreground">AI</span>
            </span>
          </Link>
          <p className="mb-4 md:mb-5 text-xs md:text-sm leading-relaxed text-muted-foreground">
            Institutional-grade AI trading platform leveraging Claude & ChatGPT to trade Gold, Oil, and premium Tech stocks around the clock.
          </p>
          <div className="flex items-center gap-2 text-xs md:text-sm text-primary">
            <Shield className="h-3.5 w-3.5 md:h-4 md:w-4" />
            <span className="font-medium tracking-wide">Secure USDT TRC20 Payments</span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="mb-3 md:mb-5 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-primary">Quick Links</h4>
          <ul className="space-y-2 md:space-y-3">
            {[
              { to: "/", label: "Home" },
              { to: "/dashboard", label: "Portfolio Dashboard" },
              { to: "/deposit", label: "Invest Now" },
              { to: "/auth", label: "Sign In / Sign Up" },
            ].map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="group flex items-center gap-1.5 text-xs md:text-sm text-muted-foreground transition-colors hover:text-foreground">
                  <ArrowRight className="h-3 w-3 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5 text-primary" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Markets */}
        <div>
          <h4 className="mb-3 md:mb-5 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-primary">Markets We Trade</h4>
          <ul className="space-y-2 md:space-y-3">
            {[
              { label: "Gold (XAU/USD)", desc: "Commodities" },
              { label: "Crude Oil (WTI)", desc: "Energy" },
              { label: "AAPL, NVDA, MSFT", desc: "Tech Stocks" },
              { label: "GOOGL, TSLA", desc: "Growth Stocks" },
            ].map((item, i) => (
              <li key={i} className="text-xs md:text-sm">
                <span className="font-medium text-foreground">{item.label}</span>
                <span className="ml-1 md:ml-2 text-[10px] md:text-xs text-muted-foreground">— {item.desc}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Info */}
        <div>
          <h4 className="mb-3 md:mb-5 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-primary">Contact & Info</h4>
          <ul className="space-y-2 md:space-y-3">
            <li className="flex items-start gap-2 text-xs md:text-sm text-muted-foreground">
              <Mail className="mt-0.5 h-3.5 w-3.5 md:h-4 md:w-4 flex-shrink-0 text-primary" />
              <span>support@finovaai.com</span>
            </li>
            <li className="flex items-start gap-2 text-xs md:text-sm text-muted-foreground">
              <MessageSquare className="mt-0.5 h-3.5 w-3.5 md:h-4 md:w-4 flex-shrink-0 text-primary" />
              <span>Custom investment plans available</span>
            </li>
            <li className="flex items-start gap-2 text-xs md:text-sm text-muted-foreground">
              <Globe className="mt-0.5 h-3.5 w-3.5 md:h-4 md:w-4 flex-shrink-0 text-primary" />
              <span>Worldwide access, 24/7 trading</span>
            </li>
            <li className="flex items-start gap-2 text-xs md:text-sm text-muted-foreground">
              <Users className="mt-0.5 h-3.5 w-3.5 md:h-4 md:w-4 flex-shrink-0 text-primary" />
              <span>5% referral bonus on deposits</span>
            </li>
          </ul>
          <div className="mt-4 md:mt-5 rounded-lg md:rounded-xl border border-primary/15 bg-primary/5 p-3 md:p-4">
            <p className="text-[10px] md:text-xs font-semibold text-primary tracking-wide">Profit Split</p>
            <p className="mt-1 text-[10px] md:text-xs text-muted-foreground">You keep <span className="font-bold text-profit-green">70%</span> of all profits. Platform retains 30%.</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-10 md:mt-14 flex flex-col items-center gap-3 md:gap-4 border-t border-border/30 pt-6 md:pt-8 md:flex-row md:justify-between">
        <p className="text-[10px] md:text-xs text-muted-foreground/70">
          © 2026 FinovaAI. All rights reserved.
        </p>
        <p className="text-[10px] md:text-xs text-muted-foreground/70 text-center md:text-right max-w-md">
          <span className="font-medium text-foreground/50">Disclaimer:</span> Trading involves risk. Past performance does not guarantee future results. Invest responsibly.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
