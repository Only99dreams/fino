import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate, Link, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Mail, Lock, User, Gift } from "lucide-react";
import GovSeal from "@/components/GovSeal";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const ref = searchParams.get("ref");
    if (ref) {
      setReferralCode(ref);
      setIsLogin(false);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast({ title: "Welcome back!" });
        navigate("/dashboard");
      } else {
        let referrerId: string | null = null;
        if (referralCode.trim()) {
          const { data: referrer } = await supabase
            .from("profiles")
            .select("user_id")
            .eq("referral_code", referralCode.trim())
            .maybeSingle();
          if (referrer) referrerId = referrer.user_id;
        }

        const { data: signUpData, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName },
            emailRedirectTo: window.location.origin,
          },
        });
        if (error) throw error;

        if (referrerId && signUpData.user) {
          await supabase
            .from("profiles")
            .update({ referred_by: referrerId })
            .eq("user_id", signUpData.user.id);
        }

        toast({ title: "Account created! Check your email to verify, then sign in." });
      }
    } catch (error: any) {
      toast({ title: error.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-gradient-hero px-4 py-8">
      <div className="pointer-events-none absolute inset-0 bg-official-grid opacity-50" />
      <div className="pointer-events-none absolute inset-0 bg-official-rules opacity-20" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md"
      >
        <Link to="/" className="mb-8 flex flex-col items-center gap-3 text-center">
          <GovSeal size="md" />
          <span className="flex flex-col leading-none">
            <span className="font-mono text-[8px] uppercase tracking-[0.26em] text-primary/70">
              Investor Access Portal
            </span>
            <span className="mt-1.5 font-display text-2xl font-semibold">
              Finova<span className="text-primary">AI</span>
            </span>
          </span>
        </Link>

        <div className="institution-card p-5 md:p-8">
          <div className="mb-6 border-b border-primary/15 pb-5 text-center">
            <p className="section-label">{isLogin ? "Secure Sign In" : "Account Registration"}</p>
            <h2 className="mt-3 font-display text-2xl text-foreground md:text-3xl">
              {isLogin ? "Welcome Back" : "Create Your Account"}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {isLogin ? "Sign in to your investment portfolio" : "Invest in government-backed programs"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Full Name"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="border-primary/15 bg-background/60 pl-10 text-foreground placeholder:text-muted-foreground"
                  required
                />
              </div>
            )}
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-primary/15 bg-background/60 pl-10 text-foreground placeholder:text-muted-foreground"
                required
              />
            </div>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border-primary/15 bg-background/60 pl-10 text-foreground placeholder:text-muted-foreground"
                required
                minLength={6}
              />
            </div>
            {!isLogin && (
              <div className="relative">
                <Gift className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Referral Code (optional)"
                  value={referralCode}
                  onChange={(e) => setReferralCode(e.target.value)}
                  className="border-primary/15 bg-background/60 pl-10 text-foreground placeholder:text-muted-foreground"
                />
              </div>
            )}
            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-primary font-semibold text-primary-foreground shadow-gold hover:bg-primary/90"
            >
              {loading ? "Loading..." : isLogin ? "Sign In" : "Create Account"}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="font-semibold text-primary hover:underline"
            >
              {isLogin ? "Sign Up" : "Sign In"}
            </button>
          </p>
        </div>

        <p className="mt-4 text-center text-[10px] leading-relaxed text-muted-foreground/60 md:text-xs">
          Government-backed programs · AI-assisted monitoring · Enterprise-grade encryption
        </p>
      </motion.div>
    </div>
  );
};

export default Auth;
