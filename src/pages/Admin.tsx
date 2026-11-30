import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Users, UserPlus, DollarSign, CheckCircle, XCircle, BarChart3, ArrowDownToLine, ShieldCheck, ShieldOff, Settings, Save, Eye, Pencil, X, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import FooterCompact from "@/components/FooterCompact";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";

const Admin = () => {
  const { user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [deposits, setDeposits] = useState<any[]>([]);
  const [withdrawals, setWithdrawals] = useState<any[]>([]);
  const [profiles, setProfiles] = useState<any[]>([]);
  const [userRoles, setUserRoles] = useState<any[]>([]);
  const [tab, setTab] = useState<"deposits" | "withdrawals" | "users" | "support" | "settings">("deposits");
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [settingsDraft, setSettingsDraft] = useState<Record<string, string>>({});
  const [savingSettings, setSavingSettings] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any | null>(null);
  const [editingUser, setEditingUser] = useState(false);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [investments, setInvestments] = useState<any[]>([]);
  const [supportMessages, setSupportMessages] = useState<any[]>([]);
  const [selectedChatUser, setSelectedChatUser] = useState<string | null>(null);
  const [adminReply, setAdminReply] = useState("");
  const [sendingReply, setSendingReply] = useState(false);
  const [createUserOpen, setCreateUserOpen] = useState(false);
  const [newUserName, setNewUserName] = useState("");
  const [newUserEmail, setNewUserEmail] = useState("");
  const [newUserPassword, setNewUserPassword] = useState("");
  const [newUserIsAdmin, setNewUserIsAdmin] = useState(false);
  const [creatingUser, setCreatingUser] = useState(false);
  const [editPassword, setEditPassword] = useState("");

  // Inline edit state for deposits
  const [editingDepositId, setEditingDepositId] = useState<string | null>(null);
  const [editDepositAmount, setEditDepositAmount] = useState("");
  const [editDepositStatus, setEditDepositStatus] = useState("");

  // Inline edit state for withdrawals
  const [editingWithdrawalId, setEditingWithdrawalId] = useState<string | null>(null);
  const [editWithdrawalAmount, setEditWithdrawalAmount] = useState("");
  const [editWithdrawalStatus, setEditWithdrawalStatus] = useState("");

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) navigate("/");
  }, [user, isAdmin, loading, navigate]);

  useEffect(() => {
    if (!isAdmin) return;
    fetchData();
  }, [isAdmin]);

  const fetchData = async () => {
    const [{ data: deps }, { data: wds }, { data: profs }, { data: roles }, { data: sets }, { data: invs }, { data: msgs }] = await Promise.all([
      supabase.from("deposits").select("*").order("created_at", { ascending: false }),
      supabase.from("withdrawals").select("*").order("created_at", { ascending: false }),
      supabase.from("profiles").select("*").order("created_at", { ascending: false }),
      supabase.from("user_roles").select("*"),
      supabase.from("platform_settings").select("*"),
      supabase.from("investments").select("*").order("created_at", { ascending: false }),
      supabase.from("support_messages").select("*").order("created_at", { ascending: true }),
    ]);
    setDeposits(deps || []);
    setWithdrawals(wds || []);
    setProfiles(profs || []);
    setUserRoles(roles || []);
    setInvestments(invs || []);
    setSupportMessages(msgs || []);
    const settingsMap: Record<string, string> = {};
    (sets || []).forEach((s: any) => { settingsMap[s.key] = s.value; });
    setSettings(settingsMap);
    setSettingsDraft(settingsMap);
  };

  const handleDepositAction = async (id: string, status: "approved" | "rejected") => {
    const { error } = await supabase.from("deposits").update({ status, reviewed_at: new Date().toISOString(), reviewed_by: user!.id }).eq("id", id);
    if (error) { toast({ title: error.message, variant: "destructive" }); return; }
    toast({ title: `Deposit ${status}!` });
    fetchData();
  };

  const handleSaveDeposit = async (id: string) => {
    const { error } = await supabase.from("deposits").update({
      amount: Number(editDepositAmount),
      status: editDepositStatus,
      reviewed_at: new Date().toISOString(),
      reviewed_by: user!.id,
    }).eq("id", id);
    if (error) { toast({ title: error.message, variant: "destructive" }); return; }
    toast({ title: "Deposit updated!" });
    setEditingDepositId(null);
    fetchData();
  };

  const handleWithdrawalAction = async (id: string, status: "approved" | "rejected") => {
    const { error } = await supabase.from("withdrawals").update({ status, reviewed_at: new Date().toISOString(), reviewed_by: user!.id }).eq("id", id);
    if (error) { toast({ title: error.message, variant: "destructive" }); return; }
    toast({ title: `Withdrawal ${status}!` });
    fetchData();
  };

  const handleSaveWithdrawal = async (id: string) => {
    const { error } = await supabase.from("withdrawals").update({
      amount: Number(editWithdrawalAmount),
      status: editWithdrawalStatus,
      reviewed_at: new Date().toISOString(),
      reviewed_by: user!.id,
    }).eq("id", id);
    if (error) { toast({ title: error.message, variant: "destructive" }); return; }
    toast({ title: "Withdrawal updated!" });
    setEditingWithdrawalId(null);
    fetchData();
  };

  const isUserAdmin = (userId: string) => userRoles.some(r => r.user_id === userId && r.role === "admin");

  const toggleAdminRole = async (userId: string) => {
    if (userId === user!.id) {
      toast({ title: "You cannot remove your own admin role", variant: "destructive" });
      return;
    }
    const hasAdmin = isUserAdmin(userId);
    if (hasAdmin) {
      const role = userRoles.find(r => r.user_id === userId && r.role === "admin");
      if (role) {
        const { error } = await supabase.from("user_roles").delete().eq("id", role.id);
        if (error) { toast({ title: error.message, variant: "destructive" }); return; }
        toast({ title: "Admin role removed" });
      }
    } else {
      const { error } = await supabase.from("user_roles").insert({ user_id: userId, role: "admin" });
      if (error) { toast({ title: error.message, variant: "destructive" }); return; }
      toast({ title: "Admin role granted!" });
    }
    fetchData();
  };

  const getUserDeposits = (userId: string) => deposits.filter(d => d.user_id === userId && d.status === "approved").reduce((s, d) => s + Number(d.amount), 0);
  const getUserWithdrawals = (userId: string) => withdrawals.filter(w => w.user_id === userId);
  const getUserInvestments = (userId: string) => investments.filter(i => i.user_id === userId);
  const getUserAllDeposits = (userId: string) => deposits.filter(d => d.user_id === userId);

  const openUserDetail = (profile: any) => {
    setSelectedUser(profile);
    setEditName(profile.full_name || "");
    setEditEmail(profile.email || "");
    setEditPassword("");
    setEditingUser(false);
  };

  const handleSaveUser = async () => {
    if (!selectedUser) return;
    const { error } = await (supabase as any).rpc("admin_update_user", {
      p_user_id: selectedUser.user_id,
      p_email: editEmail.trim(),
      p_full_name: editName.trim(),
      p_password: editPassword.trim() ? editPassword.trim() : null,
    });
    if (error) {
      toast({ title: error.message, variant: "destructive" });
      return;
    }
    toast({ title: "User account updated!" });
    setEditingUser(false);
    setEditPassword("");
    fetchData();
    setSelectedUser((prev: any) => prev ? { ...prev, full_name: editName.trim(), email: editEmail.trim() } : null);
  };

  const handleCreateUser = async () => {
    if (!newUserEmail.trim()) {
      toast({ title: "Enter an email address", variant: "destructive" });
      return;
    }
    if (newUserPassword.length < 6) {
      toast({ title: "Password must be at least 6 characters", variant: "destructive" });
      return;
    }

    setCreatingUser(true);
    const { error } = await (supabase as any).rpc("admin_create_user", {
      p_email: newUserEmail.trim(),
      p_password: newUserPassword,
      p_full_name: newUserName.trim(),
      p_is_admin: newUserIsAdmin,
    });
    setCreatingUser(false);

    if (error) {
      toast({ title: error.message, variant: "destructive" });
      return;
    }

    toast({ title: "User account created!" });
    setCreateUserOpen(false);
    setNewUserName("");
    setNewUserEmail("");
    setNewUserPassword("");
    setNewUserIsAdmin(false);
    fetchData();
  };

  const [editingInvestmentId, setEditingInvestmentId] = useState<string | null>(null);
  const [editCurrentValue, setEditCurrentValue] = useState("");
  const [editProfit, setEditProfit] = useState("");
  const [editInvestmentAmount, setEditInvestmentAmount] = useState("");
  const [editInvestmentStatus, setEditInvestmentStatus] = useState("");

  const handleSaveInvestment = async (investmentId: string) => {
    const { error } = await supabase
      .from("investments")
      .update({
        amount: Number(editInvestmentAmount),
        current_value: Number(editCurrentValue),
        profit: Number(editProfit),
        status: editInvestmentStatus,
        updated_at: new Date().toISOString(),
      })
      .eq("id", investmentId);
    if (error) {
      toast({ title: error.message, variant: "destructive" });
      return;
    }
    toast({ title: "Investment updated!" });
    setEditingInvestmentId(null);
    fetchData();
  };

  const handleAddInvestment = async (userId: string) => {
    const { error } = await supabase.from("investments").insert({
      user_id: userId,
      amount: 0,
      current_value: 0,
      profit: 0,
      status: "active",
    });
    if (error) {
      toast({ title: error.message, variant: "destructive" });
      return;
    }
    toast({ title: "Investment created!" });
    fetchData();
  };

  const handleSaveSettings = async () => {
    setSavingSettings(true);
    const updates = Object.entries(settingsDraft).filter(([k, v]) => v !== settings[k]);
    for (const [key, value] of updates) {
      const { error } = await supabase
        .from("platform_settings")
        .update({ value, updated_at: new Date().toISOString(), updated_by: user!.id })
        .eq("key", key);
      if (error) {
        toast({ title: `Failed to update ${key}: ${error.message}`, variant: "destructive" });
        setSavingSettings(false);
        return;
      }
    }
    toast({ title: "Settings saved successfully!" });
    await fetchData();
    setSavingSettings(false);
  };

  const updateDraft = (key: string, value: string) => {
    setSettingsDraft(prev => ({ ...prev, [key]: value }));
  };

  const hasSettingsChanges = Object.entries(settingsDraft).some(([k, v]) => v !== settings[k]);

  const totalInvested = deposits.filter(d => d.status === "approved").reduce((s, d) => s + Number(d.amount), 0);
  const platformShare = Number(settings.profit_split_platform ?? 30);
  const pendingWithdrawals = withdrawals.filter(w => w.status === "pending");

  if (loading) return <div className="flex min-h-screen items-center justify-center bg-background text-foreground">Loading...</div>;

  const getProfileName = (userId: string) => {
    const p = profiles.find(pr => pr.user_id === userId);
    return p?.full_name || p?.email || userId.slice(0, 8) + "...";
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 pt-28 pb-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-primary/60" />
            <span className="section-label">Operations Console</span>
          </div>
          <h1 className="mb-2 font-display text-3xl text-foreground md:text-4xl">Admin Panel</h1>
          <p className="mb-8 text-sm leading-relaxed text-muted-foreground md:text-base">
            Manage deposits, withdrawals, users, and government-backed investment programs
          </p>

          {/* Stats - responsive */}
          <div className="mb-6 md:mb-8 grid grid-cols-2 gap-3 md:gap-4 md:grid-cols-5">
            {[
              { label: "Total Users", value: profiles.length.toString(), icon: Users, color: "text-primary" },
              { label: "Total Invested", value: `$${totalInvested.toLocaleString()}`, icon: DollarSign, color: "text-foreground" },
              { label: "Pending Deposits", value: deposits.filter(d => d.status === "pending").length.toString(), icon: BarChart3, color: "text-primary" },
              { label: "Pending Withdrawals", value: pendingWithdrawals.length.toString(), icon: ArrowDownToLine, color: "text-primary" },
              { label: `Program Fees (${platformShare}%)`, value: `$${(totalInvested * platformShare / 100).toFixed(0)}`, icon: DollarSign, color: "text-profit-green" },
            ].map((s, i) => (
              <div key={i} className="rounded-md border border-primary/15 bg-card/70 p-3 md:p-4">
                <s.icon className={`mb-2 h-4 w-4 md:h-5 md:w-5 ${s.color}`} strokeWidth={1.6} />
                <div className={`font-display text-xl font-semibold ${s.color}`}>{s.value}</div>
                <div className="mono-label mt-1.5">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Tabs - scrollable on mobile */}
          <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
            {(["deposits", "withdrawals", "users", "support", "settings"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)}
                className={`whitespace-nowrap rounded-lg px-4 md:px-5 py-2 text-xs md:text-sm font-medium capitalize transition-colors ${
                  tab === t ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}>
                {t === "settings" && <Settings className="mr-1 inline h-3.5 w-3.5" />}
                {t}
                {t === "withdrawals" && pendingWithdrawals.length > 0 && (
                  <span className="ml-2 inline-flex h-4 w-4 md:h-5 md:w-5 items-center justify-center rounded-full bg-loss-red text-[9px] md:text-[10px] font-bold text-destructive-foreground">
                    {pendingWithdrawals.length}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* DEPOSITS TAB */}
          {tab === "deposits" && (
            <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-xs md:text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-[10px] md:text-xs text-muted-foreground">
                      <th className="px-3 md:px-6 py-3 font-medium">User</th>
                      <th className="px-3 md:px-6 py-3 font-medium">Plan</th>
                      <th className="px-3 md:px-6 py-3 font-medium">Amount</th>
                      <th className="px-3 md:px-6 py-3 font-medium">Date</th>
                      <th className="px-3 md:px-6 py-3 font-medium">Status</th>
                      <th className="px-3 md:px-6 py-3 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {deposits.length === 0 && (
                      <tr><td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">No deposits yet</td></tr>
                    )}
                    {deposits.map((d) => (
                      <tr key={d.id} className="border-t border-border/50 hover:bg-secondary/30 transition-colors">
                        <td className="px-3 md:px-6 py-3 text-foreground text-xs">{getProfileName(d.user_id)}</td>
                        <td className="px-3 md:px-6 py-3 text-foreground">{d.plan}</td>
                        <td className="px-3 md:px-6 py-3">
                          {editingDepositId === d.id ? (
                            <Input className="h-7 w-24 text-xs font-mono" type="number" value={editDepositAmount} onChange={(e) => setEditDepositAmount(e.target.value)} />
                          ) : (
                            <span className="font-mono font-semibold text-primary">${Number(d.amount).toLocaleString()}</span>
                          )}
                        </td>
                        <td className="px-3 md:px-6 py-3 text-muted-foreground">{new Date(d.created_at).toLocaleDateString()}</td>
                        <td className="px-3 md:px-6 py-3">
                          {editingDepositId === d.id ? (
                            <select value={editDepositStatus} onChange={(e) => setEditDepositStatus(e.target.value)}
                              className="h-7 rounded-md border border-border bg-background px-2 text-xs text-foreground">
                              <option value="pending">pending</option>
                              <option value="approved">approved</option>
                              <option value="rejected">rejected</option>
                            </select>
                          ) : (
                            <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] md:text-xs font-bold ${
                              d.status === "approved" ? "bg-profit-green/10 text-profit-green"
                              : d.status === "rejected" ? "bg-loss-red/10 text-loss-red"
                              : "bg-primary/10 text-primary"
                            }`}>{d.status}</span>
                          )}
                        </td>
                        <td className="px-3 md:px-6 py-3">
                          {editingDepositId === d.id ? (
                            <div className="flex gap-1">
                              <Button size="sm" onClick={() => handleSaveDeposit(d.id)} className="h-7 px-2 text-[10px] bg-profit-green text-success-foreground hover:bg-profit-green/80">
                                <Save className="mr-1 h-3 w-3" /> Save
                              </Button>
                              <Button size="sm" variant="outline" onClick={() => setEditingDepositId(null)} className="h-7 px-2 text-[10px]">
                                <X className="h-3 w-3" />
                              </Button>
                            </div>
                          ) : (
                            <div className="flex gap-1 flex-wrap">
                              {d.status === "pending" && (
                                <>
                                  <Button size="sm" onClick={() => handleDepositAction(d.id, "approved")} className="h-7 px-2 text-[10px] bg-profit-green text-success-foreground hover:bg-profit-green/80">
                                    <CheckCircle className="mr-1 h-3 w-3" /> Approve
                                  </Button>
                                  <Button size="sm" variant="outline" onClick={() => handleDepositAction(d.id, "rejected")} className="h-7 px-2 text-[10px] border-loss-red/30 text-loss-red hover:bg-loss-red/10">
                                    <XCircle className="mr-1 h-3 w-3" /> Reject
                                  </Button>
                                </>
                              )}
                              <Button size="sm" variant="outline" onClick={() => { setEditingDepositId(d.id); setEditDepositAmount(String(d.amount)); setEditDepositStatus(d.status); }}
                                className="h-7 px-2 text-[10px] border-primary/30 text-primary hover:bg-primary/10">
                                <Pencil className="mr-1 h-3 w-3" /> Edit
                              </Button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* WITHDRAWALS TAB */}
          {tab === "withdrawals" && (
            <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-xs md:text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-[10px] md:text-xs text-muted-foreground">
                      <th className="px-3 md:px-6 py-3 font-medium">User</th>
                      <th className="px-3 md:px-6 py-3 font-medium">Amount</th>
                      <th className="px-3 md:px-6 py-3 font-medium">Wallet</th>
                      <th className="px-3 md:px-6 py-3 font-medium">Date</th>
                      <th className="px-3 md:px-6 py-3 font-medium">Status</th>
                      <th className="px-3 md:px-6 py-3 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {withdrawals.length === 0 && (
                      <tr><td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">No withdrawal requests yet</td></tr>
                    )}
                    {withdrawals.map((w) => (
                      <tr key={w.id} className="border-t border-border/50 hover:bg-secondary/30 transition-colors">
                        <td className="px-3 md:px-6 py-3 text-foreground text-xs">{getProfileName(w.user_id)}</td>
                        <td className="px-3 md:px-6 py-3">
                          {editingWithdrawalId === w.id ? (
                            <Input className="h-7 w-24 text-xs font-mono" type="number" value={editWithdrawalAmount} onChange={(e) => setEditWithdrawalAmount(e.target.value)} />
                          ) : (
                            <span className="font-mono font-semibold text-profit-green">${Number(w.amount).toLocaleString()}</span>
                          )}
                        </td>
                        <td className="px-3 md:px-6 py-3 font-mono text-xs text-foreground">{w.wallet_address.slice(0, 10)}...</td>
                        <td className="px-3 md:px-6 py-3 text-muted-foreground">{new Date(w.created_at).toLocaleDateString()}</td>
                        <td className="px-3 md:px-6 py-3">
                          {editingWithdrawalId === w.id ? (
                            <select value={editWithdrawalStatus} onChange={(e) => setEditWithdrawalStatus(e.target.value)}
                              className="h-7 rounded-md border border-border bg-background px-2 text-xs text-foreground">
                              <option value="pending">pending</option>
                              <option value="approved">approved</option>
                              <option value="rejected">rejected</option>
                            </select>
                          ) : (
                            <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] md:text-xs font-bold ${
                              w.status === "approved" ? "bg-profit-green/10 text-profit-green"
                              : w.status === "rejected" ? "bg-loss-red/10 text-loss-red"
                              : "bg-primary/10 text-primary"
                            }`}>{w.status}</span>
                          )}
                        </td>
                        <td className="px-3 md:px-6 py-3">
                          {editingWithdrawalId === w.id ? (
                            <div className="flex gap-1">
                              <Button size="sm" onClick={() => handleSaveWithdrawal(w.id)} className="h-7 px-2 text-[10px] bg-profit-green text-success-foreground hover:bg-profit-green/80">
                                <Save className="mr-1 h-3 w-3" /> Save
                              </Button>
                              <Button size="sm" variant="outline" onClick={() => setEditingWithdrawalId(null)} className="h-7 px-2 text-[10px]">
                                <X className="h-3 w-3" />
                              </Button>
                            </div>
                          ) : (
                            <div className="flex gap-1 flex-wrap">
                              {w.status === "pending" && (
                                <>
                                  <Button size="sm" onClick={() => handleWithdrawalAction(w.id, "approved")} className="h-7 px-2 text-[10px] bg-profit-green text-success-foreground hover:bg-profit-green/80">
                                    <CheckCircle className="mr-1 h-3 w-3" /> Approve
                                  </Button>
                                  <Button size="sm" variant="outline" onClick={() => handleWithdrawalAction(w.id, "rejected")} className="h-7 px-2 text-[10px] border-loss-red/30 text-loss-red hover:bg-loss-red/10">
                                    <XCircle className="mr-1 h-3 w-3" /> Reject
                                  </Button>
                                </>
                              )}
                              <Button size="sm" variant="outline" onClick={() => { setEditingWithdrawalId(w.id); setEditWithdrawalAmount(String(w.amount)); setEditWithdrawalStatus(w.status); }}
                                className="h-7 px-2 text-[10px] border-primary/30 text-primary hover:bg-primary/10">
                                <Pencil className="mr-1 h-3 w-3" /> Edit
                              </Button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === "users" && (
            <>
              <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="font-display text-xl text-foreground">User Accounts</h2>
                  <p className="mono-label mt-1">Create and manage investor accounts</p>
                </div>
                <Button size="sm" onClick={() => setCreateUserOpen(true)} className="bg-primary font-semibold text-primary-foreground shadow-gold hover:bg-primary/90">
                  <UserPlus className="mr-1.5 h-3.5 w-3.5" /> Create User
                </Button>
              </div>
              <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-xs md:text-sm">
                  <thead>
                    <tr className="border-b border-border text-left text-[10px] md:text-xs text-muted-foreground">
                      <th className="px-3 md:px-6 py-3 font-medium">Name</th>
                      <th className="px-3 md:px-6 py-3 font-medium">Email</th>
                      <th className="px-3 md:px-6 py-3 font-medium">Invested</th>
                      <th className="hidden md:table-cell px-6 py-3 font-medium">Referral Code</th>
                      <th className="px-3 md:px-6 py-3 font-medium">Role</th>
                      <th className="hidden md:table-cell px-6 py-3 font-medium">Joined</th>
                      <th className="px-3 md:px-6 py-3 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {profiles.length === 0 && (
                      <tr><td colSpan={7} className="px-6 py-8 text-center text-muted-foreground">No users yet</td></tr>
                    )}
                    {profiles.map((u) => {
                      const admin = isUserAdmin(u.user_id);
                      const invested = getUserDeposits(u.user_id);
                      return (
                        <tr key={u.id} className="border-t border-border/50 hover:bg-secondary/30 transition-colors">
                          <td className="px-3 md:px-6 py-3 font-medium text-foreground">{u.full_name || "—"}</td>
                          <td className="px-3 md:px-6 py-3 text-muted-foreground text-xs">{u.email}</td>
                          <td className="px-3 md:px-6 py-3 font-mono text-foreground">{invested > 0 ? `$${invested.toLocaleString()}` : "—"}</td>
                          <td className="hidden md:table-cell px-6 py-3 font-mono text-primary">{u.referral_code}</td>
                          <td className="px-3 md:px-6 py-3">
                            <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              admin ? "bg-primary/10 text-primary" : "bg-secondary text-muted-foreground"
                            }`}>
                              {admin ? "Admin" : "User"}
                            </span>
                          </td>
                          <td className="hidden md:table-cell px-6 py-3 text-muted-foreground">{new Date(u.created_at).toLocaleDateString()}</td>
                          <td className="px-3 md:px-6 py-3">
                            <div className="flex gap-1 flex-wrap">
                              <Button size="sm" variant="outline" onClick={() => openUserDetail(u)} className="h-7 px-2 text-[10px] border-primary/30 text-primary hover:bg-primary/10">
                                <Eye className="mr-1 h-3 w-3" /> View
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => toggleAdminRole(u.user_id)}
                                className={`h-7 px-2 text-[10px] ${
                                  admin
                                    ? "border-loss-red/30 text-loss-red hover:bg-loss-red/10"
                                    : "border-primary/30 text-primary hover:bg-primary/10"
                                }`}
                              >
                                {admin ? (
                                  <><ShieldOff className="mr-1 h-3 w-3" /> Remove</>
                                ) : (
                                  <><ShieldCheck className="mr-1 h-3 w-3" /> Admin</>
                                )}
                              </Button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
            </>
          )}

          {tab === "support" && (() => {
            // Group messages by user
            const userIds = [...new Set(supportMessages.map((m: any) => m.user_id))];
            const chatUsers = userIds.map((uid) => {
              const msgs = supportMessages.filter((m: any) => m.user_id === uid);
              const lastMsg = msgs[msgs.length - 1];
              const unread = msgs.filter((m: any) => m.sender === "user" && !m.read).length;
              return { user_id: uid, lastMsg, unread, messageCount: msgs.length };
            }).sort((a, b) => new Date(b.lastMsg.created_at).getTime() - new Date(a.lastMsg.created_at).getTime());

            const selectedMessages = selectedChatUser ? supportMessages.filter((m: any) => m.user_id === selectedChatUser) : [];

            const handleAdminSend = async () => {
              if (!adminReply.trim() || !selectedChatUser) return;
              setSendingReply(true);
              await supabase.from("support_messages").insert({
                user_id: selectedChatUser,
                message: adminReply.trim(),
                sender: "admin",
              });
              setAdminReply("");
              setSendingReply(false);
              fetchData();
            };

            return (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* User list */}
                <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
                  <div className="border-b border-border px-4 py-3">
                    <h3 className="text-sm font-bold text-foreground">Conversations ({chatUsers.length})</h3>
                  </div>
                  <div className="max-h-[500px] overflow-y-auto">
                    {chatUsers.length === 0 && <p className="p-4 text-xs text-muted-foreground">No support messages yet</p>}
                    {chatUsers.map((cu) => (
                      <button key={cu.user_id} onClick={() => setSelectedChatUser(cu.user_id)}
                        className={`w-full text-left px-4 py-3 border-b border-border/30 hover:bg-secondary/30 transition-colors ${selectedChatUser === cu.user_id ? "bg-primary/5 border-l-2 border-l-primary" : ""}`}>
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-foreground">{getProfileName(cu.user_id)}</span>
                          {cu.unread > 0 && <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">{cu.unread}</span>}
                        </div>
                        <p className="mt-0.5 text-[10px] text-muted-foreground truncate">{cu.lastMsg.message}</p>
                        <p className="text-[9px] text-muted-foreground/60">{new Date(cu.lastMsg.created_at).toLocaleString()}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Chat area */}
                <div className="md:col-span-2 rounded-xl border border-border bg-card shadow-card overflow-hidden flex flex-col" style={{ height: 540 }}>
                  {!selectedChatUser ? (
                    <div className="flex-1 flex items-center justify-center">
                      <p className="text-sm text-muted-foreground">Select a conversation to view messages</p>
                    </div>
                  ) : (
                    <>
                      <div className="border-b border-border px-4 py-3">
                        <p className="text-sm font-bold text-foreground">{getProfileName(selectedChatUser)}</p>
                      </div>
                      <div className="flex-1 overflow-y-auto p-4 space-y-2">
                        {selectedMessages.map((msg: any) => (
                          <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-start" : "justify-end"}`}>
                            <div className={`max-w-[70%] rounded-xl px-3 py-2 text-xs ${
                              msg.sender === "user" ? "bg-secondary text-foreground rounded-bl-sm" : "bg-primary text-primary-foreground rounded-br-sm"
                            }`}>
                              <p>{msg.message}</p>
                              <p className={`mt-1 text-[9px] ${msg.sender === "user" ? "text-muted-foreground" : "text-primary-foreground/60"}`}>
                                {new Date(msg.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="border-t border-border p-3">
                        <form onSubmit={(e) => { e.preventDefault(); handleAdminSend(); }} className="flex gap-2">
                          <Input placeholder="Type a reply..." value={adminReply} onChange={(e) => setAdminReply(e.target.value)}
                            className="flex-1 text-xs bg-background border-border/50" />
                          <Button type="submit" size="icon" disabled={sendingReply || !adminReply.trim()} className="bg-primary text-primary-foreground">
                            <Send className="h-4 w-4" />
                          </Button>
                        </form>
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })()}

          {tab === "settings" && (
            <div className="space-y-6">
              <div className="rounded-xl border border-border bg-card p-4 md:p-6 shadow-card">
                <h3 className="mb-4 text-base md:text-lg font-bold text-foreground">Payment Settings</h3>
                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-xs md:text-sm font-medium text-foreground">USDT TRC20 Wallet Address</label>
                    <Input value={settingsDraft.wallet_address || ""} onChange={(e) => updateDraft("wallet_address", e.target.value)} placeholder="Enter your USDT TRC20 wallet address" className="font-mono" />
                    <p className="mt-1 text-[10px] md:text-xs text-muted-foreground">Users will send deposits to this wallet address</p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-4 md:p-6 shadow-card">
                <h3 className="mb-4 text-base md:text-lg font-bold text-foreground">Returns Split</h3>
                <div className="grid gap-4 grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-xs md:text-sm font-medium text-foreground">User Share (%)</label>
                    <Input type="number" min={0} max={100} value={settingsDraft.profit_split_user || ""} onChange={(e) => { updateDraft("profit_split_user", e.target.value); updateDraft("profit_split_platform", String(100 - Number(e.target.value))); }} />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs md:text-sm font-medium text-foreground">Platform Share (%)</label>
                    <Input type="number" min={0} max={100} value={settingsDraft.profit_split_platform || ""} onChange={(e) => { updateDraft("profit_split_platform", e.target.value); updateDraft("profit_split_user", String(100 - Number(e.target.value))); }} />
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-4 md:p-6 shadow-card">
                <h3 className="mb-2 text-base md:text-lg font-bold text-foreground">Investment Programs</h3>
                <p className="mb-4 text-xs text-muted-foreground">
                  Programs: Treasury Instruments (Short duration) · Public Infrastructure (Long term) · Sovereign Allocations (Diversified). Government-linked Assets (Curated) is a bespoke option.
                </p>
                <div className="space-y-4 md:space-y-6">
                  {[1, 2, 3].map((n) => (
                    <div key={n} className="rounded-lg border border-border/50 bg-secondary/20 p-3 md:p-4">
                      <p className="mb-2 md:mb-3 text-xs md:text-sm font-semibold text-primary">Program {n}</p>
                      <div className="grid gap-3 grid-cols-2">
                        <div>
                          <label className="mb-1 block text-[10px] md:text-xs font-medium text-muted-foreground">Name</label>
                          <Input value={settingsDraft[`plan_${n}_name`] || ""} onChange={(e) => updateDraft(`plan_${n}_name`, e.target.value)} />
                        </div>
                        <div>
                          <label className="mb-1 block text-[10px] md:text-xs font-medium text-muted-foreground">Amount ($)</label>
                          <Input type="number" min={1} step={1} value={settingsDraft[`plan_${n}_amount`] || ""} onChange={(e) => updateDraft(`plan_${n}_amount`, e.target.value)} />
                          <p className="mt-1 text-[10px] text-muted-foreground/70">Canonical tiers: $5,000 / $10,000 / $30,000. Numeric values only.</p>
                        </div>
                      </div>
                      <div className="mt-2 md:mt-3">
                        <label className="mb-1 block text-[10px] md:text-xs font-medium text-muted-foreground">Description (shown on the landing page)</label>
                        <Input value={settingsDraft[`plan_${n}_description`] || ""} onChange={(e) => updateDraft(`plan_${n}_description`, e.target.value)} placeholder="Describe the government-backed program and its allocation" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-4 md:p-6 shadow-card">
                <h3 className="mb-2 text-base md:text-lg font-bold text-foreground">Curated Program</h3>
                <p className="mb-4 text-xs text-muted-foreground">
                  Government-linked Assets (Curated) is a bespoke option, not a priced tier.
                </p>
                <div className="space-y-4">
                  <div>
                    <label className="mb-1 block text-[10px] md:text-xs font-medium text-muted-foreground">Name</label>
                    <Input value={settingsDraft.curated_program_name || ""} onChange={(e) => updateDraft("curated_program_name", e.target.value)} />
                  </div>
                  <div>
                    <label className="mb-1 block text-[10px] md:text-xs font-medium text-muted-foreground">Description</label>
                    <Textarea rows={3} value={settingsDraft.curated_program_description || ""} onChange={(e) => updateDraft("curated_program_description", e.target.value)} />
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-4 md:p-6 shadow-card">
                <h3 className="mb-4 text-base md:text-lg font-bold text-foreground">Platform Info & Branding</h3>
                <div className="space-y-4">
                  <div className="grid gap-4 grid-cols-1 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs md:text-sm font-medium text-foreground">Platform Name</label>
                      <Input value={settingsDraft.platform_name || ""} onChange={(e) => updateDraft("platform_name", e.target.value)} />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs md:text-sm font-medium text-foreground">Support Email</label>
                      <Input type="email" value={settingsDraft.support_email || ""} onChange={(e) => updateDraft("support_email", e.target.value)} />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1.5 block text-xs md:text-sm font-medium text-foreground">Disclaimer Text</label>
                    <Textarea rows={3} value={settingsDraft.disclaimer || ""} onChange={(e) => updateDraft("disclaimer", e.target.value)} />
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 md:p-5">
                <h3 className="mb-1.5 flex items-center gap-2 text-sm md:text-base font-bold text-primary">
                  <ShieldCheck className="h-4 w-4" /> Compliance Note
                </h3>
                <p className="text-xs md:text-sm leading-relaxed text-muted-foreground">
                  Only describe a program as government-backed where the backing has been verified and the claim is permitted. Keep program descriptions and the disclaimer accurate and up to date.
                </p>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSaveSettings} disabled={!hasSettingsChanges || savingSettings} className="bg-primary text-primary-foreground hover:bg-primary/90">
                  <Save className="mr-2 h-4 w-4" />
                  {savingSettings ? "Saving..." : "Save Settings"}
                </Button>
              </div>
            </div>
          )}
        </motion.div>

        {/* User Detail Dialog */}
        <Dialog open={createUserOpen} onOpenChange={(open) => { if (!open) setCreateUserOpen(false); }}>
          <DialogContent className="max-w-md bg-card border-border">
            <DialogHeader>
              <DialogTitle className="font-display text-xl text-foreground">Create User Account</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <label className="mono-label mb-2 block">Full Name</label>
                <Input placeholder="Investor name" value={newUserName} onChange={(e) => setNewUserName(e.target.value)} />
              </div>
              <div>
                <label className="mono-label mb-2 block">Email</label>
                <Input type="email" placeholder="investor@example.com" value={newUserEmail} onChange={(e) => setNewUserEmail(e.target.value)} />
              </div>
              <div>
                <label className="mono-label mb-2 block">Password</label>
                <Input type="password" placeholder="At least 6 characters" value={newUserPassword} onChange={(e) => setNewUserPassword(e.target.value)} />
              </div>
              <label className="flex cursor-pointer items-center gap-2.5 rounded-md border border-primary/15 bg-primary/5 p-3">
                <input
                  type="checkbox"
                  checked={newUserIsAdmin}
                  onChange={(e) => setNewUserIsAdmin(e.target.checked)}
                  className="h-4 w-4 accent-primary"
                />
                <span className="text-xs text-foreground">Grant administrator access</span>
              </label>
              <Button onClick={handleCreateUser} disabled={creatingUser} className="w-full bg-primary font-semibold text-primary-foreground shadow-gold hover:bg-primary/90">
                <UserPlus className="mr-2 h-4 w-4" />
                {creatingUser ? "Creating..." : "Create Account"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        <Dialog open={!!selectedUser} onOpenChange={(open) => { if (!open) setSelectedUser(null); }}>
          <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto bg-card border-border">
            <DialogHeader>
              <DialogTitle className="text-foreground">User Details</DialogTitle>
            </DialogHeader>
            {selectedUser && (() => {
              const uid = selectedUser.user_id;
              const userDeps = getUserAllDeposits(uid);
              const userWds = getUserWithdrawals(uid);
              const userInvs = getUserInvestments(uid);
              const totalInv = userDeps.filter((d: any) => d.status === "approved").reduce((s: number, d: any) => s + Number(d.amount), 0);
              const totalProfit = userInvs.reduce((s: number, i: any) => s + Number(i.profit), 0);
              const admin = isUserAdmin(uid);

              return (
                <div className="space-y-6">
                  <div className="rounded-lg border border-border bg-secondary/20 p-4">
                    <div className="mb-3 flex items-center justify-between">
                      <h4 className="text-sm font-bold text-foreground">Profile</h4>
                      <Button size="sm" variant="outline" onClick={() => setEditingUser(!editingUser)} className="h-7 text-xs">
                        {editingUser ? <><X className="mr-1 h-3 w-3" /> Cancel</> : <><Pencil className="mr-1 h-3 w-3" /> Edit</>}
                      </Button>
                    </div>
                    {editingUser ? (
                      <div className="space-y-3">
                        <div>
                          <label className="mb-1 block text-xs font-medium text-muted-foreground">Full Name</label>
                          <Input value={editName} onChange={(e) => setEditName(e.target.value)} />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-medium text-muted-foreground">Email</label>
                          <Input value={editEmail} onChange={(e) => setEditEmail(e.target.value)} />
                        </div>
                        <div>
                          <label className="mb-1 block text-xs font-medium text-muted-foreground">New Password (leave blank to keep current)</label>
                          <Input type="password" placeholder="At least 6 characters" value={editPassword} onChange={(e) => setEditPassword(e.target.value)} />
                        </div>
                        <Button size="sm" onClick={handleSaveUser} className="bg-primary text-primary-foreground">
                          <Save className="mr-1 h-3 w-3" /> Save Changes
                        </Button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div><span className="text-muted-foreground">Name:</span> <span className="ml-1 font-medium text-foreground">{selectedUser.full_name || "—"}</span></div>
                        <div><span className="text-muted-foreground">Email:</span> <span className="ml-1 text-foreground">{selectedUser.email}</span></div>
                        <div><span className="text-muted-foreground">Referral:</span> <span className="ml-1 font-mono text-primary">{selectedUser.referral_code}</span></div>
                        <div><span className="text-muted-foreground">Role:</span> <span className={`ml-1 font-bold ${admin ? "text-primary" : "text-muted-foreground"}`}>{admin ? "Admin" : "User"}</span></div>
                        <div><span className="text-muted-foreground">Joined:</span> <span className="ml-1 text-foreground">{new Date(selectedUser.created_at).toLocaleDateString()}</span></div>
                        <div><span className="text-muted-foreground">User ID:</span> <span className="ml-1 font-mono text-xs text-foreground">{uid.slice(0, 12)}...</span></div>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="rounded-lg border border-border bg-card p-3 text-center">
                      <div className="text-lg font-bold text-foreground">${totalInv.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">Total Invested</div>
                    </div>
                    <div className="rounded-lg border border-border bg-card p-3 text-center">
                      <div className="text-lg font-bold text-profit-green">${totalProfit.toLocaleString()}</div>
                      <div className="text-xs text-muted-foreground">Total Profit</div>
                    </div>
                    <div className="rounded-lg border border-border bg-card p-3 text-center">
                      <div className="text-lg font-bold text-foreground">{userWds.length}</div>
                      <div className="text-xs text-muted-foreground">Withdrawals</div>
                    </div>
                  </div>

                  {/* Deposits */}
                  <div>
                    <h4 className="mb-2 text-sm font-bold text-foreground">Deposits ({userDeps.length})</h4>
                    {userDeps.length === 0 ? (
                      <p className="text-xs text-muted-foreground">No deposits</p>
                    ) : (
                      <div className="max-h-40 overflow-y-auto rounded-lg border border-border">
                        <table className="w-full text-xs">
                          <thead><tr className="border-b border-border text-muted-foreground"><th className="px-3 py-2 text-left">Plan</th><th className="px-3 py-2 text-left">Amount</th><th className="px-3 py-2 text-left">Status</th><th className="px-3 py-2 text-left">Date</th></tr></thead>
                          <tbody>
                            {userDeps.map((d: any) => (
                              <tr key={d.id} className="border-t border-border/50">
                                <td className="px-3 py-2 text-foreground">{d.plan}</td>
                                <td className="px-3 py-2 font-mono text-primary">${Number(d.amount).toLocaleString()}</td>
                                <td className="px-3 py-2"><span className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${d.status === "approved" ? "bg-profit-green/10 text-profit-green" : d.status === "rejected" ? "bg-loss-red/10 text-loss-red" : "bg-primary/10 text-primary"}`}>{d.status}</span></td>
                                <td className="px-3 py-2 text-muted-foreground">{new Date(d.created_at).toLocaleDateString()}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>

                  {/* Investments */}
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <h4 className="text-sm font-bold text-foreground">Investments ({userInvs.length})</h4>
                      <Button size="sm" variant="outline" onClick={() => handleAddInvestment(uid)} className="h-6 px-2 text-[10px] border-primary/30 text-primary hover:bg-primary/10">
                        + Add Investment
                      </Button>
                    </div>
                    {userInvs.length === 0 ? (
                      <p className="text-xs text-muted-foreground">No investments</p>
                    ) : (
                      <div className="max-h-52 overflow-y-auto rounded-lg border border-border">
                        <table className="w-full text-xs">
                          <thead><tr className="border-b border-border text-muted-foreground"><th className="px-3 py-2 text-left">Amount</th><th className="px-3 py-2 text-left">Current</th><th className="px-3 py-2 text-left">Profit</th><th className="px-3 py-2 text-left">Status</th><th className="px-3 py-2 text-left">Actions</th></tr></thead>
                          <tbody>
                            {userInvs.map((inv: any) => (
                              <tr key={inv.id} className="border-t border-border/50">
                                {editingInvestmentId === inv.id ? (
                                  <>
                                    <td className="px-3 py-2"><Input className="h-7 w-24 text-xs font-mono" type="number" value={editInvestmentAmount} onChange={(e) => setEditInvestmentAmount(e.target.value)} /></td>
                                    <td className="px-3 py-2"><Input className="h-7 w-24 text-xs font-mono" type="number" value={editCurrentValue} onChange={(e) => setEditCurrentValue(e.target.value)} /></td>
                                    <td className="px-3 py-2"><Input className="h-7 w-24 text-xs font-mono" type="number" value={editProfit} onChange={(e) => setEditProfit(e.target.value)} /></td>
                                    <td className="px-3 py-2">
                                      <select value={editInvestmentStatus} onChange={(e) => setEditInvestmentStatus(e.target.value)} className="h-7 rounded-md border border-border bg-background px-2 text-xs text-foreground">
                                        <option value="active">active</option>
                                        <option value="closed">closed</option>
                                      </select>
                                    </td>
                                    <td className="px-3 py-2">
                                      <div className="flex gap-1">
                                        <Button size="sm" onClick={() => handleSaveInvestment(inv.id)} className="h-6 px-2 text-[10px] bg-profit-green text-success-foreground hover:bg-profit-green/80"><Save className="mr-1 h-2.5 w-2.5" />Save</Button>
                                        <Button size="sm" variant="outline" onClick={() => setEditingInvestmentId(null)} className="h-6 px-2 text-[10px]"><X className="h-2.5 w-2.5" /></Button>
                                      </div>
                                    </td>
                                  </>
                                ) : (
                                  <>
                                    <td className="px-3 py-2 font-mono text-foreground">${Number(inv.amount).toLocaleString()}</td>
                                    <td className="px-3 py-2 font-mono text-foreground">${Number(inv.current_value).toLocaleString()}</td>
                                    <td className="px-3 py-2 font-mono text-profit-green">${Number(inv.profit).toLocaleString()}</td>
                                    <td className="px-3 py-2"><span className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${inv.status === "active" ? "bg-profit-green/10 text-profit-green" : "bg-secondary text-muted-foreground"}`}>{inv.status}</span></td>
                                    <td className="px-3 py-2">
                                      <Button size="sm" variant="outline" onClick={() => { setEditingInvestmentId(inv.id); setEditInvestmentAmount(String(inv.amount)); setEditCurrentValue(String(inv.current_value)); setEditProfit(String(inv.profit)); setEditInvestmentStatus(inv.status); }} className="h-6 px-2 text-[10px] border-primary/30 text-primary hover:bg-primary/10">
                                        <Pencil className="mr-1 h-2.5 w-2.5" /> Edit
                                      </Button>
                                    </td>
                                  </>
                                )}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>

                  {/* Withdrawals */}
                  <div>
                    <h4 className="mb-2 text-sm font-bold text-foreground">Withdrawals ({userWds.length})</h4>
                    {userWds.length === 0 ? (
                      <p className="text-xs text-muted-foreground">No withdrawals</p>
                    ) : (
                      <div className="max-h-40 overflow-y-auto rounded-lg border border-border">
                        <table className="w-full text-xs">
                          <thead><tr className="border-b border-border text-muted-foreground"><th className="px-3 py-2 text-left">Amount</th><th className="px-3 py-2 text-left">Wallet</th><th className="px-3 py-2 text-left">Status</th><th className="px-3 py-2 text-left">Date</th></tr></thead>
                          <tbody>
                            {userWds.map((w: any) => (
                              <tr key={w.id} className="border-t border-border/50">
                                <td className="px-3 py-2 font-mono text-profit-green">${Number(w.amount).toLocaleString()}</td>
                                <td className="px-3 py-2 font-mono text-foreground">{w.wallet_address.slice(0, 12)}...</td>
                                <td className="px-3 py-2"><span className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${w.status === "approved" ? "bg-profit-green/10 text-profit-green" : w.status === "rejected" ? "bg-loss-red/10 text-loss-red" : "bg-primary/10 text-primary"}`}>{w.status}</span></td>
                                <td className="px-3 py-2 text-muted-foreground">{new Date(w.created_at).toLocaleDateString()}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              );
            })()}
          </DialogContent>
        </Dialog>
      </main>
      <FooterCompact />
    </div>
  );
};

export default Admin;
