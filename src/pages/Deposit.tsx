import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Copy, Upload, CheckCircle, AlertCircle, Landmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import FooterCompact from "@/components/FooterCompact";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { usePlatformSettings } from "@/hooks/usePlatformSettings";

const Deposit = () => {
  const { settings: platformSettings, loading: settingsLoading } = usePlatformSettings();
  const walletAddress = platformSettings.wallet_address || "TXrZ9B8k7v2Lx5j3m9N6pQ1wR4tY7uI0oP";
  const plans = [
    { label: platformSettings.plan_1_name || "Treasury Instruments", amount: Number(platformSettings.plan_1_amount || 5000) },
    { label: platformSettings.plan_2_name || "Public Infrastructure", amount: Number(platformSettings.plan_2_amount || 10000) },
    { label: platformSettings.plan_3_name || "Sovereign Allocations", amount: Number(platformSettings.plan_3_amount || 30000) },
  ];

  const [selectedPlan, setSelectedPlan] = useState(1);
  const [isCustom, setIsCustom] = useState(false);
  const [customAmount, setCustomAmount] = useState("");
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) navigate("/auth");
  }, [user, loading, navigate]);

  const handleCopy = () => {
    navigator.clipboard.writeText(walletAddress);
    toast({ title: "Wallet address copied!" });
  };

  const handleSubmit = async () => {
    if (!proofFile || !user) {
      toast({ title: "Please upload proof of payment", variant: "destructive" });
      return;
    }
    setUploading(true);
    try {
      // Upload proof to storage
      const fileExt = proofFile.name.split(".").pop();
      const filePath = `${user.id}/${Date.now()}.${fileExt}`;
      const { error: uploadError } = await supabase.storage.from("payment-proofs").upload(filePath, proofFile);
      if (uploadError) throw uploadError;

      const depositAmount = isCustom ? Number(customAmount) : plans[selectedPlan].amount;
      const depositPlan = isCustom ? "Custom" : plans[selectedPlan].label;
      
      if (!depositAmount || depositAmount <= 0) {
        toast({ title: "Please enter a valid amount", variant: "destructive" });
        setUploading(false);
        return;
      }

      // Create deposit record
      const { error: insertError } = await supabase.from("deposits").insert({
        user_id: user.id,
        plan: depositPlan,
        amount: depositAmount,
        proof_url: filePath,
      });
      if (insertError) throw insertError;

      setSubmitted(true);
      toast({ title: "Payment proof submitted! Admin will verify shortly." });
    } catch (error: any) {
      toast({ title: error.message, variant: "destructive" });
    } finally {
      setUploading(false);
    }
  };

  if (loading || settingsLoading) return <div className="flex min-h-screen items-center justify-center bg-background text-foreground">Loading...</div>;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto max-w-2xl px-4 pt-24 md:pt-28 pb-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-primary/60" />
            <span className="section-label">Capital Allocation</span>
          </div>
          <div className="mb-2 flex items-center gap-3">
            <Landmark className="h-5 w-5 text-primary" strokeWidth={1.6} />
            <h1 className="font-display text-3xl text-foreground md:text-4xl">Fund Your Investment</h1>
          </div>
          <p className="mb-8 text-sm leading-relaxed text-muted-foreground md:text-base">
            Choose a government-backed program, send USDT (TRC20), and upload proof of payment
          </p>

          <div className="mb-8">
            <label className="section-label mb-3 block">Select Investment Program</label>
            <div className="grid grid-cols-2 gap-2 sm:gap-3 sm:grid-cols-4">
              {plans.map((plan, i) => (
                <button key={i} onClick={() => { setSelectedPlan(i); setIsCustom(false); }}
                  className={`rounded-md border p-3 text-center transition-all md:p-4 ${
                    !isCustom && selectedPlan === i
                      ? "border-primary bg-primary/10 shadow-gold"
                      : "border-primary/15 bg-card/70 hover:border-primary/40"
                  }`}>
                  <div className="mono-label mb-2">Program 0{i + 1}</div>
                  <div className="text-[10px] font-medium leading-tight text-muted-foreground md:text-xs">{plan.label}</div>
                  <div className={`mt-2 font-display text-xl font-semibold md:text-2xl ${!isCustom && selectedPlan === i ? "text-primary" : "text-foreground"}`}>
                    ${plan.amount.toLocaleString()}
                  </div>
                </button>
              ))}
              <button onClick={() => setIsCustom(true)}
                className={`rounded-md border p-3 text-center transition-all md:p-4 ${
                  isCustom ? "border-primary bg-primary/10 shadow-gold" : "border-primary/15 bg-card/70 hover:border-primary/40"
                }`}>
                <div className="mono-label mb-2">Program 04</div>
                <div className="text-[10px] font-medium leading-tight text-muted-foreground md:text-xs">Government-linked Assets</div>
                <div className={`mt-2 text-xs font-semibold uppercase tracking-[0.16em] ${isCustom ? "text-primary" : "text-foreground"}`}>Curated</div>
              </button>
            </div>
            {isCustom && (
              <div className="mt-3">
                <label className="mb-1 block text-xs font-medium text-muted-foreground">Curated allocation amount (USD)</label>
                <Input type="number" min={1} placeholder="e.g. 750" value={customAmount} onChange={(e) => setCustomAmount(e.target.value)}
                  className="border-primary/15 bg-background font-mono text-lg" />
              </div>
            )}
          </div>

          <div className="institution-card mb-8 p-6">
            <div className="mb-2 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">Send USDT (TRC20 Network Only)</span>
            </div>
            <p className="mb-4 text-xs text-muted-foreground">
              Send exactly <span className="text-primary font-bold">${isCustom ? (Number(customAmount) || 0).toLocaleString() : plans[selectedPlan].amount.toLocaleString()} USDT</span> to the address below.
            </p>
            <div className="flex items-center gap-2 rounded-md border border-primary/15 bg-secondary/50 p-2.5 md:p-3">
              <code className="flex-1 break-all font-mono text-[11px] md:text-sm text-foreground leading-relaxed">{walletAddress}</code>
              <button onClick={handleCopy} className="flex-shrink-0 rounded-md border border-primary/20 bg-primary/10 p-2 transition-colors hover:bg-primary/20">
                <Copy className="h-4 w-4 text-primary" />
              </button>
            </div>
            <p className="mt-3 text-[10px] md:text-xs text-muted-foreground/70">
              Allocations are activated after verification. Government backing applies to eligible programs only.
            </p>
          </div>

          {!submitted ? (
            <div className="institution-card p-6">
              <h3 className="mb-4 font-semibold text-foreground">Upload Proof of Payment</h3>
              <label className="mb-4 flex cursor-pointer flex-col items-center gap-3 rounded-md border border-dashed border-primary/25 bg-secondary/20 p-8 text-center transition-colors hover:border-primary/50 hover:bg-primary/5">
                <Upload className="h-8 w-8 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">
                  {proofFile ? proofFile.name : "Click to upload screenshot or transaction ID"}
                </span>
                <Input type="file" accept="image/*" className="hidden" onChange={(e) => setProofFile(e.target.files?.[0] || null)} />
              </label>
              <Button onClick={handleSubmit} disabled={uploading}
                className="w-full bg-primary font-semibold text-primary-foreground shadow-gold hover:bg-primary/90">
                {uploading ? "Uploading..." : "Submit Payment Proof"}
              </Button>
            </div>
          ) : (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="rounded-xl border border-profit-green/30 bg-profit-green/5 p-8 text-center">
              <CheckCircle className="mx-auto mb-4 h-12 w-12 text-profit-green" />
              <h3 className="mb-2 text-xl font-bold text-foreground">Payment Proof Submitted!</h3>
              <p className="text-sm text-muted-foreground">Our team will verify your payment and activate your allocation within 24 hours.</p>
            </motion.div>
          )}
        </motion.div>
      </main>
      <FooterCompact />
    </div>
  );
};

export default Deposit;
