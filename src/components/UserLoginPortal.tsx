import React, { useState } from "react";
import { useStore } from "../context/StoreContext";
import { User, Lock, Mail, Phone, KeyRound, ShieldCheck, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

export const UserLoginPortal: React.FC = () => {
  const {
    currentUser,
    setCurrentUser,
    loginDemoUser,
    logout,
    setActiveTab,
    showToast
  } = useStore();

  const [mode, setMode] = useState<"login" | "register" | "forgot" | "otp">("login");
  
  // Form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [otpSent, setOtpSent] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      showToast("Please enter email and password");
      return;
    }
    // Authenticate
    loginDemoUser("user");
    showToast("Welcome back! Successfully logged into your account.");
    setActiveTab("dashboard");
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      showToast("Please complete all registration fields");
      return;
    }
    setCurrentUser({
      id: `usr_${Date.now()}`,
      name,
      email,
      role: "user",
      phone: phone || "+91 98765 43210",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400",
      walletBalance: 1000,
      createdAt: new Date().toISOString().split("T")[0],
      addresses: [
        {
          id: "addr_new",
          fullName: name,
          street: "740 Fifth Avenue",
          city: "Mumbai",
          state: "Maharashtra",
          postalCode: "400001",
          country: "India",
          phone: phone || "+91 98765 43210",
          isDefault: true,
          addressType: "Home"
        }
      ]
    });
    showToast("Account created successfully! Welcome to our boutique.");
    setActiveTab("dashboard");
  };

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) {
      showToast("Please enter a valid mobile number");
      return;
    }
    setOtpSent(true);
    showToast(`4-Digit OTP sent to ${phone}`);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.join("").length < 4) {
      showToast("Please enter full 4-digit OTP code");
      return;
    }
    loginDemoUser("user");
    showToast("Mobile OTP verified! Access granted.");
    setActiveTab("dashboard");
  };

  const handleGoogleLogin = () => {
    loginDemoUser("user");
    showToast("Logged in with Google Account successfully!");
    setActiveTab("dashboard");
  };

  // If already logged in
  if (currentUser && currentUser.role === "user") {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12 text-[#222222]">
        <div className="bg-[#FFFFFF] border border-[#EAE6E0] rounded-3xl p-8 shadow-sm text-center max-w-lg mx-auto space-y-6">
          <div className="w-20 h-20 rounded-full bg-[#8C6A52]/10 text-[#8C6A52] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <div>
            <span className="text-xs font-semibold text-[#8C6A52] uppercase tracking-wider block mb-1">
              Active User Account
            </span>
            <h2 className="text-2xl font-serif font-bold text-[#222222]">Hello, {currentUser.name}</h2>
            <p className="text-xs text-[#666666] mt-1">{currentUser.email}</p>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3 border-t border-[#EAE6E0]">
            <button
              onClick={() => setActiveTab("dashboard")}
              className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#8C6A52] hover:bg-[#6F513D] text-white text-xs font-semibold tracking-wider uppercase shadow-sm"
            >
              Go To My Dashboard
            </button>
            <button
              onClick={() => {
                logout();
                showToast("Logged out successfully");
              }}
              className="w-full sm:w-auto px-6 py-3 rounded-full border border-[#EAE6E0] hover:bg-[#F8F6F2] text-[#222222] text-xs font-semibold tracking-wider uppercase"
            >
              Log Out
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-[#F8F6F2] text-[#222222]">
      <div className="w-full max-w-md bg-[#FFFFFF] border border-[#EAE6E0] rounded-3xl p-8 shadow-xl relative overflow-hidden">
        
        {/* Top Header Badge */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8C6A52]/10 text-[#8C6A52] text-xs font-semibold tracking-widest uppercase mb-3">
            <User className="w-3.5 h-3.5" />
            <span>Customer Portal /user/login</span>
          </div>
          <h2 className="text-2xl font-serif font-bold text-[#222222]">
            {mode === "login" && "Welcome Back"}
            {mode === "register" && "Create Your Account"}
            {mode === "forgot" && "Reset Password"}
            {mode === "otp" && "Mobile OTP Login"}
          </h2>
          <p className="text-xs text-[#666666] mt-1">
            Access your orders, wishlist, wallet balance & personalized recommendations
          </p>
        </div>

        {/* Auth Mode Toggle Tabs */}
        <div className="flex rounded-2xl bg-[#F8F6F2] p-1 mb-6 border border-[#EAE6E0]">
          <button
            onClick={() => setMode("login")}
            className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all ${
              mode === "login" ? "bg-[#8C6A52] text-white shadow-xs" : "text-[#666666] hover:text-[#222222]"
            }`}
          >
            Email Login
          </button>
          <button
            onClick={() => setMode("register")}
            className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all ${
              mode === "register" ? "bg-[#8C6A52] text-white shadow-xs" : "text-[#666666] hover:text-[#222222]"
            }`}
          >
            Register
          </button>
          <button
            onClick={() => setMode("otp")}
            className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all ${
              mode === "otp" ? "bg-[#8C6A52] text-white shadow-xs" : "text-[#666666] hover:text-[#222222]"
            }`}
          >
            OTP Login
          </button>
        </div>

        {/* Mode: LOGIN */}
        {mode === "login" && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#222222] mb-1">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="eleanor@example.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-[#F8F6F2] border border-[#EAE6E0] rounded-2xl py-3 pl-10 pr-4 text-xs text-[#222222] focus:outline-none focus:border-[#8C6A52]"
                  required
                />
                <Mail className="w-4 h-4 text-[#8C6A52] absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-semibold text-[#222222]">Password</label>
                <button
                  type="button"
                  onClick={() => setMode("forgot")}
                  className="text-[11px] font-semibold text-[#8C6A52] hover:underline"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full bg-[#F8F6F2] border border-[#EAE6E0] rounded-2xl py-3 pl-10 pr-4 text-xs text-[#222222] focus:outline-none focus:border-[#8C6A52]"
                  required
                />
                <Lock className="w-4 h-4 text-[#8C6A52] absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#8C6A52] hover:bg-[#6F513D] text-white text-xs font-semibold tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-2"
            >
              <span>Sign In</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Quick Demo Autofill */}
            <div className="pt-3 text-center">
              <button
                type="button"
                onClick={() => {
                  setEmail("eleanor@anushe.com");
                  setPassword("demo1234");
                }}
                className="text-[11px] text-[#8C6A52] hover:underline font-medium"
              >
                Autofill Demo Customer Credentials
              </button>
            </div>
          </form>
        )}

        {/* Mode: REGISTER */}
        {mode === "register" && (
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#222222] mb-1">Full Name</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Eleanor Vance"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-[#F8F6F2] border border-[#EAE6E0] rounded-2xl py-3 pl-10 pr-4 text-xs text-[#222222] focus:outline-none focus:border-[#8C6A52]"
                  required
                />
                <User className="w-4 h-4 text-[#8C6A52] absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#222222] mb-1">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  placeholder="name@domain.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-[#F8F6F2] border border-[#EAE6E0] rounded-2xl py-3 pl-10 pr-4 text-xs text-[#222222] focus:outline-none focus:border-[#8C6A52]"
                  required
                />
                <Mail className="w-4 h-4 text-[#8C6A52] absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#222222] mb-1">Mobile Phone</label>
              <div className="relative">
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="w-full bg-[#F8F6F2] border border-[#EAE6E0] rounded-2xl py-3 pl-10 pr-4 text-xs text-[#222222] focus:outline-none focus:border-[#8C6A52]"
                />
                <Phone className="w-4 h-4 text-[#8C6A52] absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#222222] mb-1">Create Password</label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="At least 8 characters"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full bg-[#F8F6F2] border border-[#EAE6E0] rounded-2xl py-3 pl-10 pr-4 text-xs text-[#222222] focus:outline-none focus:border-[#8C6A52]"
                  required
                />
                <Lock className="w-4 h-4 text-[#8C6A52] absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#8C6A52] hover:bg-[#6F513D] text-white text-xs font-semibold tracking-wider uppercase transition-all shadow-md flex items-center justify-center gap-2"
            >
              <span>Create Account</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* Mode: FORGOT PASSWORD */}
        {mode === "forgot" && (
          <div className="space-y-4">
            {!resetSent ? (
              <form onSubmit={(e) => {
                e.preventDefault();
                setResetSent(true);
                showToast(`Password reset link sent to ${email || "your email"}`);
              }} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#222222] mb-1">Registered Email</label>
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="your.email@example.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full bg-[#F8F6F2] border border-[#EAE6E0] rounded-2xl py-3 pl-10 pr-4 text-xs text-[#222222] focus:outline-none focus:border-[#8C6A52]"
                      required
                    />
                    <Mail className="w-4 h-4 text-[#8C6A52] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#8C6A52] hover:bg-[#6F513D] text-white text-xs font-semibold tracking-wider uppercase transition-all shadow-md"
                >
                  Send Reset Instructions
                </button>
              </form>
            ) : (
              <div className="p-4 bg-[#8C6A52]/10 border border-[#8C6A52]/30 rounded-2xl text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-[#8C6A52] mx-auto" />
                <p className="text-xs font-semibold text-[#222222]">Password Reset Link Dispatched!</p>
                <p className="text-[11px] text-[#666666]">Check your email inbox for password recovery instructions.</p>
                <button
                  onClick={() => {
                    setResetSent(false);
                    setMode("login");
                  }}
                  className="text-xs font-bold text-[#8C6A52] hover:underline pt-2 block mx-auto"
                >
                  Back to Sign In
                </button>
              </div>
            )}
          </div>
        )}

        {/* Mode: OTP LOGIN */}
        {mode === "otp" && (
          <div className="space-y-4">
            {!otpSent ? (
              <form onSubmit={handleSendOtp} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#222222] mb-1">Mobile Phone Number</label>
                  <div className="relative">
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      className="w-full bg-[#F8F6F2] border border-[#EAE6E0] rounded-2xl py-3 pl-10 pr-4 text-xs text-[#222222] focus:outline-none focus:border-[#8C6A52]"
                      required
                    />
                    <Phone className="w-4 h-4 text-[#8C6A52] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#8C6A52] hover:bg-[#6F513D] text-white text-xs font-semibold tracking-wider uppercase transition-all shadow-md"
                >
                  Request SMS OTP Code
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-4 text-center">
                <p className="text-xs text-[#666666]">Enter the 4-digit code sent to <strong className="text-[#222222]">{phone}</strong></p>
                <div className="flex justify-center gap-2">
                  {[0, 1, 2, 3].map((idx) => (
                    <input
                      key={idx}
                      id={`otp-field-${idx}`}
                      type="text"
                      maxLength={1}
                      value={otp[idx]}
                      onChange={(e) => {
                        const val = e.target.value;
                        const updated = [...otp];
                        updated[idx] = val;
                        setOtp(updated);
                        if (val && idx < 3) {
                          document.getElementById(`otp-field-${idx + 1}`)?.focus();
                        }
                      }}
                      className="w-12 h-12 text-center text-lg font-bold bg-[#F8F6F2] border border-[#EAE6E0] rounded-xl focus:border-[#8C6A52] focus:outline-none"
                    />
                  ))}
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#8C6A52] hover:bg-[#6F513D] text-white text-xs font-semibold tracking-wider uppercase transition-all shadow-md"
                >
                  Verify OTP & Log In
                </button>
              </form>
            )}
          </div>
        )}

        {/* Social / Google Login */}
        <div className="pt-6 mt-6 border-t border-[#EAE6E0] space-y-3">
          <div className="relative text-center">
            <span className="bg-[#FFFFFF] px-3 text-[10px] text-[#666666] uppercase tracking-wider font-semibold relative z-10">
              Or Instant Sign In
            </span>
            <div className="absolute inset-0 top-1/2 border-t border-[#EAE6E0]" />
          </div>

          <button
            onClick={handleGoogleLogin}
            className="w-full py-3 rounded-2xl border border-[#EAE6E0] hover:bg-[#F8F6F2] text-[#222222] text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
            </svg>
            <span>Continue with Google</span>
          </button>
        </div>

      </div>
    </div>
  );
};
