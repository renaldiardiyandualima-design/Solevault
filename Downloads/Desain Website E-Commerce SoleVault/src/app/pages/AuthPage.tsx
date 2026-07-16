import { useState } from "react";
import { Link } from "react-router";
import { Shield, Eye, EyeOff, ArrowRight, CheckCircle } from "lucide-react";

export function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");

  return (
    <div className="min-h-screen bg-[#080808] flex">
      {/* Left panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 relative overflow-hidden p-12">
        <img
          src="https://images.unsplash.com/photo-1579298245158-33e8f568f7d3?w=900&h=1200&fit=crop&auto=format"
          alt="Auth bg"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#080808] via-[#080808]/70 to-transparent" />
        <div className="relative z-10">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-[#10B981] flex items-center justify-center">
              <Shield className="w-4 h-4 text-[#080808]" strokeWidth={2.5} />
            </div>
            <span className="text-white tracking-[0.12em] uppercase"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "20px", fontWeight: 800 }}>
              SOLEVAULT
            </span>
          </Link>
        </div>
        <div className="relative z-10">
          <h2 className="text-white mb-4"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "48px", fontWeight: 900, textTransform: "uppercase", lineHeight: "0.95" }}>
            UNLOCK THE
            <br />
            <span className="text-[#10B981]">VAULT</span>
          </h2>
          <p className="text-[#A1A1AA] text-sm leading-relaxed max-w-sm mb-8">
            Bergabung dengan 247K+ kolektor sneaker premium Indonesia. Jual, beli, dan koleksi dengan aman dan terverifikasi.
          </p>
          <div className="space-y-3">
            {[
              "Verifikasi keaslian 100% oleh tim ahli",
              "Transaksi aman dengan sistem escrow",
              "Akses ke koleksi langka & eksklusif",
              "Komunitas sneakerhead terbesar di Indonesia",
            ].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#10B981] shrink-0" />
                <span className="text-[#A1A1AA] text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative z-10 text-[#52525B] text-xs">
          © 2026 SOLEVAULT. All rights reserved.
        </div>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 rounded bg-[#10B981] flex items-center justify-center">
              <Shield className="w-4 h-4 text-[#080808]" strokeWidth={2.5} />
            </div>
            <span className="text-white tracking-[0.12em] uppercase"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "20px", fontWeight: 800 }}>
              SOLEVAULT
            </span>
          </div>

          <div className="mb-8">
            <h1 className="text-white mb-1.5"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "32px", fontWeight: 800, textTransform: "uppercase" }}>
              {mode === "login" ? "Selamat Datang" : "Buat Akun"}
            </h1>
            <p className="text-[#71717A] text-sm">
              {mode === "login"
                ? "Masuk ke akun SOLEVAULT kamu"
                : "Mulai perjalanan koleksimu bersama kami"}
            </p>
          </div>

          {/* Toggle */}
          <div className="flex bg-[#111111] border border-white/[0.08] rounded-xl p-1 mb-7">
            {(["login", "register"] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 h-9 rounded-lg text-sm font-semibold transition-all ${
                  mode === m
                    ? "bg-[#10B981] text-[#080808]"
                    : "text-[#71717A] hover:text-white"
                }`}
                style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.04em", textTransform: "uppercase" }}
              >
                {m === "login" ? "Masuk" : "Daftar"}
              </button>
            ))}
          </div>

          <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
            {mode === "register" && (
              <div>
                <label className="block text-[#A1A1AA] text-xs mb-1.5 uppercase tracking-wider"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                  Nama Lengkap
                </label>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama lengkap"
                  className="w-full h-11 px-4 bg-[#111111] border border-white/[0.08] rounded-xl text-white text-sm placeholder-[#52525B] outline-none focus:border-[#10B981]/50 transition-colors"
                />
              </div>
            )}
            <div>
              <label className="block text-[#A1A1AA] text-xs mb-1.5 uppercase tracking-wider"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@kamu.com"
                className="w-full h-11 px-4 bg-[#111111] border border-white/[0.08] rounded-xl text-white text-sm placeholder-[#52525B] outline-none focus:border-[#10B981]/50 transition-colors"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[#A1A1AA] text-xs uppercase tracking-wider"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                  Password
                </label>
                {mode === "login" && (
                  <button type="button" className="text-[#10B981] text-xs hover:underline">
                    Lupa password?
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-11 px-4 pr-11 bg-[#111111] border border-white/[0.08] rounded-xl text-white text-sm placeholder-[#52525B] outline-none focus:border-[#10B981]/50 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#52525B] hover:text-white transition-colors"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {mode === "register" && (
              <label className="flex items-start gap-2.5 cursor-pointer">
                <div className="w-4 h-4 rounded border border-white/[0.2] mt-0.5 shrink-0" />
                <span className="text-[#71717A] text-xs leading-relaxed">
                  Saya menyetujui <Link to="#" className="text-[#10B981] hover:underline">Syarat & Ketentuan</Link> dan <Link to="#" className="text-[#10B981] hover:underline">Kebijakan Privasi</Link> SOLEVAULT
                </span>
              </label>
            )}

            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#10B981] hover:bg-[#059669] text-[#080808] text-sm transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: "15px" }}
            >
              {mode === "login" ? "Masuk ke SOLEVAULT" : "Buat Akun Sekarang"}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-white/[0.06]" />
            <span className="text-[#52525B] text-xs">atau lanjutkan dengan</span>
            <div className="flex-1 h-px bg-white/[0.06]" />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {["Google", "Apple"].map((provider) => (
              <button key={provider}
                className="h-11 rounded-xl border border-white/[0.08] bg-[#111111] text-[#A1A1AA] text-sm hover:text-white hover:border-white/[0.15] transition-all flex items-center justify-center gap-2">
                {provider}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
