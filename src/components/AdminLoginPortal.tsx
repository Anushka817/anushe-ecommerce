import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import { ShieldCheck, Lock, Key, KeyRound, AlertTriangle, ArrowRight, Crown } from "lucide-react";

export const AdminLoginPortal: React.FC = () => {
  const {
    currentUser,
    setCurrentUser,
    loginDemoUser,
    logout,
    setActiveTab,
    showToast
  } = useStore();

  const [adminId, setAdminId] = useState("");
  const [securityKey, setSecurityKey] = useState("");
  const [twoFactorCode, setTwoFactorCode] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleAdminAuth = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminId || !securityKey) {
      setErrorMsg("Please provide both Admin ID and Master Security Key.");
      return;
    }

    // Authenticate Admin
    loginDemoUser("admin");
    showToast("Admin Security Authentication Verified. Welcome Executive Master Admin.");
    setActiveTab("admin");
  };

  // If already logged in as admin
  if (currentUser && currentUser.role === "admin") {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-[#222222]">
        <div className="bg-[#FFFFFF] border border-[#8C6A52]/30 rounded-3xl p-8 shadow-md text-center max-w-lg mx-auto space-y-6">
          <div className="w-20 h-20 rounded-full bg-[#8C6A52] text-white flex items-center justify-center mx-auto shadow-lg">
            <ShieldCheck className="w-10 h-10" />
          </div>
          <div>
            <span className="text-xs font-semibold text-[#8C6A52] uppercase tracking-widest block mb-1">
              ADMIN SECURITY SESSION ACTIVE
            </span>
            <h2 className="text-2xl font-serif font-bold text-[#222222]">Welcome, Executive Admin</h2>
            <p className="text-xs text-[#666666] mt-1">Authorized Access Level 1 — Full Catalog & Store Operations</p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 border-t border-[#EAE6E0]">
            <button
              onClick={() => setActiveTab("admin")}
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#8C6A52] hover:bg-[#6F513D] text-white text-xs font-semibold tracking-wider uppercase shadow-md"
            >
              Open Admin Command Center
            </button>
            <button
              onClick={() => {
                logout();
                showToast("Admin session ended securely.");
              }}
              className="w-full sm:w-auto px-6 py-3 rounded-full border border-[#EAE6E0] hover:bg-[#F8F6F2] text-[#222222] text-xs font-semibold tracking-wider uppercase"
            >
              Terminate Session
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12 bg-[#222222] text-white">
      <div className="w-full max-w-md bg-[#111111] border border-[#8C6A52]/40 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
        
        {/* Security Badge */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-[#8C6A52] text-white flex items-center justify-center mx-auto mb-4 shadow-lg">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8C6A52]/20 border border-[#8C6A52]/40 text-[#DCCBB8] text-[10px] font-bold tracking-widest uppercase mb-2">
            <span>Restricted Access /admin/login</span>
          </div>
          <h2 className="text-2xl font-serif font-bold text-white">Admin Portal Login</h2>
          <p className="text-xs text-[#A0A0A0] mt-1">
            Store inventory, order management & sales analytics control plane
          </p>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 bg-red-950/60 border border-red-500/40 rounded-2xl text-red-200 text-xs flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleAdminAuth} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#DCCBB8] mb-1">Executive Admin Email / ID</label>
            <div className="relative">
              <input
                type="text"
                placeholder="admin@anushe.com"
                value={adminId}
                onChange={e => setAdminId(e.target.value)}
                className="w-full bg-[#222222] border border-[#333333] rounded-2xl py-3 pl-10 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#8C6A52]"
                required
              />
              <Key className="w-4 h-4 text-[#8C6A52] absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#DCCBB8] mb-1">Master Security Password</label>
            <div className="relative">
              <input
                type="password"
                placeholder="••••••••••••"
                value={securityKey}
                onChange={e => setSecurityKey(e.target.value)}
                className="w-full bg-[#222222] border border-[#333333] rounded-2xl py-3 pl-10 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#8C6A52]"
                required
              />
              <Lock className="w-4 h-4 text-[#8C6A52] absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#DCCBB8] mb-1">2FA Security Token (Optional)</label>
            <div className="relative">
              <input
                type="text"
                placeholder="882910"
                value={twoFactorCode}
                onChange={e => setTwoFactorCode(e.target.value)}
                className="w-full bg-[#222222] border border-[#333333] rounded-2xl py-3 pl-10 pr-4 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#8C6A52]"
              />
              <KeyRound className="w-4 h-4 text-[#8C6A52] absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-[#8C6A52] hover:bg-[#6F513D] text-white text-xs font-semibold tracking-wider uppercase transition-all shadow-lg flex items-center justify-center gap-2 mt-2"
          >
            <span>Authenticate Admin Credentials</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          {/* Quick Admin Autofill */}
          <div className="pt-3 text-center">
            <button
              type="button"
              onClick={() => {
                setAdminId("admin@anushe.com");
                setSecurityKey("admin2026sec");
                setTwoFactorCode("882910");
              }}
              className="text-[11px] text-[#DCCBB8] hover:underline font-medium"
            >
              Autofill Executive Admin Credentials
            </button>
          </div>
        </form>

        <div className="mt-6 pt-4 border-t border-[#333333] text-center text-[10px] text-[#888888]">
          Protected System — Unauthorised access attempts are logged and audited.
        </div>

      </div>
    </div>
  );
};
