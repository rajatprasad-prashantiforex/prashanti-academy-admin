"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, Mail, ArrowRight, ShieldCheck } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials");
        return;
      }
      router.replace("/");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#060B27] px-4 py-10 text-white">
      {/* Blue gradient base */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 20% 15%, rgba(37, 99, 235, 0.28), transparent 45%), radial-gradient(circle at 85% 85%, rgba(146, 127, 29, 0.16), transparent 45%), linear-gradient(160deg, #050920 0%, #09143C 55%, #060B27 100%)",
        }}
      />

      {/* Checkboxes / grid pattern effect */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148, 163, 184, 0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.16) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Subtle checked-box accents */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-[12%] top-[18%] h-11 w-11 rounded-md border border-sky-300/25 bg-sky-400/10" />
        <div className="hidden sm:block absolute right-[16%] top-[24%] h-11 w-11 rounded-md border border-[#D4B84A]/30 bg-[#927F1D]/15" />
        <div className="hidden md:block absolute left-[22%] bottom-[20%] h-11 w-11 rounded-md border border-sky-300/20 bg-sky-400/5" />
        <div className="absolute right-[12%] bottom-[16%] h-11 w-11 rounded-md border border-sky-300/25 bg-sky-400/10" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        <div className="rounded-3xl border border-white/15 bg-[#FDFCF5] p-8 text-[#080128] shadow-[0_28px_80px_-20px_rgba(0,0,0,0.65)] sm:p-10">
          {/* Logo & Header */}
          <div className="flex flex-col items-center text-center">
            <div className="mb-4 flex min-h-16 items-center justify-centerpx-5 py-2.5 shadow-xs">
              {!logoError ? (
                <img
                  src="https://prashantiforex.co.in/images/logo.png"
                  alt="Prashanti Academy"
                  onError={() => setLogoError(true)}
                  className="h-10 w-auto object-contain"
                />
              ) : (
                <span className="text-base font-extrabold tracking-tight text-[#080128]">
                  Prashanti <span className="text-[#927F1D]">Academy</span>
                </span>
              )}
            </div>

            <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#080128]">
              Admin Sign In
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Webinar reminders & CMS control panel
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            {error && (
              <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
                {error}
              </div>
            )}

            <div className="space-y-1.5">
              <label
                htmlFor="email"
                className="block text-xs font-semibold text-[#080128]"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@prashantiacademy.in"
                  className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-[#080128] placeholder:text-slate-400 transition focus:border-[#09143C] focus:outline-none focus:ring-2 focus:ring-[#09143C]/15"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="password"
                className="block text-xs font-semibold text-[#080128]"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-11 text-sm text-[#080128] placeholder:text-slate-400 transition focus:border-[#09143C] focus:outline-none focus:ring-2 focus:ring-[#09143C]/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-[#080128] cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#09143C] py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0F2167] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
            >
              {loading ? (
                "Signing in..."
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </form>
        </div>

        <p className="mt-5 text-center text-xs text-slate-300/80">
          Authorized access only • Prashanti Academy
        </p>
      </div>
    </main>
  );
}
