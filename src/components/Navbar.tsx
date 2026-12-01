import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, LogOut, LogIn, LayoutDashboard, Wallet, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import GovSeal from "./GovSeal";
import MarketTicker from "./MarketTicker";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAdmin, signOut } = useAuth();

  const isHome = location.pathname === "/";

  const navLinks = [
    { to: "/", label: "Home", icon: null },
    ...(isHome
      ? [
          { to: "#operator", label: "Operator", icon: null },
          { to: "#plans", label: "Programs", icon: null },
          { to: "#how-it-works", label: "How It Works", icon: null },
          { to: "#why-us", label: "Why Us", icon: null },
          { to: "#testimonials", label: "Investors", icon: null },
        ]
      : []),
    ...(user
      ? [
          { to: "/dashboard", label: "Portfolio", icon: LayoutDashboard },
          { to: "/deposit", label: "Invest", icon: Wallet },
        ]
      : []),
    ...(isAdmin ? [{ to: "/admin", label: "Admin", icon: ShieldCheck }] : []),
  ];

  const handleSignOut = async () => {
    await signOut();
    navigate("/");
  };

  const handleNavClick = (to: string) => {
    setMobileOpen(false);
    if (to.startsWith("#")) {
      if (!isHome) {
        navigate("/");
        setTimeout(() => {
          document.querySelector(to)?.scrollIntoView({ behavior: "smooth" });
        }, 300);
      } else {
        document.querySelector(to)?.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="border-b border-primary/20 bg-background/95 backdrop-blur-xl"
      >
        <div className="container mx-auto flex items-center justify-between px-4 py-2.5 md:py-4">
          <Link to="/" className="flex items-center gap-2.5">
            <GovSeal size="sm" />
            <span className="flex flex-col leading-none">
              <span className="hidden font-mono text-[8px] uppercase tracking-[0.16em] text-primary/70 sm:block">
                A Horizon Legacy Trust Program
              </span>
              <span className="font-display text-lg md:text-xl font-semibold tracking-tight">
                Finova<span className="text-primary">AI</span>
              </span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-1 lg:flex">
            {navLinks.map((link) =>
              link.to.startsWith("#") ? (
                <button
                  key={link.to}
                  onClick={() => handleNavClick(link.to)}
                  className="rounded-md px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:bg-primary/5 hover:text-primary"
                >
                  {link.label}
                </button>
              ) : (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`rounded-md px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                    location.pathname === link.to
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-primary/5 hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* Desktop Auth */}
          <div className="hidden items-center gap-3 lg:flex">
            {user ? (
              <>
                <span className="text-xs text-muted-foreground font-medium truncate max-w-[160px]">{user.email}</span>
                <Button size="sm" variant="outline" onClick={handleSignOut} className="border-primary/20 text-muted-foreground hover:border-primary/40 hover:text-primary">
                  <LogOut className="mr-1 h-3.5 w-3.5" /> Sign Out
                </Button>
              </>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/auth">
                  <Button variant="ghost" size="sm" className="text-muted-foreground hover:bg-primary/5 hover:text-primary">
                    <LogIn className="mr-1.5 h-4 w-4" /> Log In
                  </Button>
                </Link>
                <Link to="/auth">
                  <Button size="sm" className="bg-primary font-semibold text-primary-foreground shadow-gold hover:bg-primary/90">
                    Get Started
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="text-foreground lg:hidden p-1.5 -mr-1.5 rounded-lg hover:bg-secondary/40 transition-colors" aria-label="Toggle menu">
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="border-t border-primary/20 bg-background/95 backdrop-blur-xl lg:hidden overflow-hidden max-h-[calc(100dvh-60px)] overflow-y-auto"
            >
              <div className="flex flex-col gap-1 p-4">
                {navLinks.map((link) =>
                  link.to.startsWith("#") ? (
                    <button
                      key={link.to}
                      onClick={() => handleNavClick(link.to)}
                      className="flex items-center gap-3 rounded-md px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:bg-primary/5 hover:text-primary text-left"
                    >
                      {link.label}
                    </button>
                  ) : (
                    <Link
                      key={link.to}
                      to={link.to}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center gap-3 rounded-md px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                        location.pathname === link.to
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-primary/5 hover:text-primary"
                      }`}
                    >
                      {link.icon && <link.icon className="h-4 w-4" />}
                      {link.label}
                    </Link>
                  )
                )}

                <div className="official-divider my-2" />

                {user ? (
                  <>
                    <span className="px-4 text-xs text-muted-foreground truncate">{user.email}</span>
                    <Button variant="outline" onClick={() => { handleSignOut(); setMobileOpen(false); }} className="mt-2 border-primary/20 text-muted-foreground">
                      <LogOut className="mr-1 h-4 w-4" /> Sign Out
                    </Button>
                  </>
                ) : (
                  <div className="flex flex-col gap-2 mt-1">
                    <Link to="/auth" onClick={() => setMobileOpen(false)}>
                      <Button variant="outline" className="w-full border-primary/20 text-foreground">
                        <LogIn className="mr-1.5 h-4 w-4" /> Log In
                      </Button>
                    </Link>
                    <Link to="/auth" onClick={() => setMobileOpen(false)}>
                      <Button className="w-full bg-primary font-semibold text-primary-foreground">
                        Get Started Free
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
      <MarketTicker />
    </div>
  );
};

export default Navbar;
