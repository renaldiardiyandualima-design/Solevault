import { useState } from "react";
import { Link, useLocation } from "react-router";
import {
  Search, ShoppingBag, Heart, Bell, User, Menu, X, ChevronDown,
  Shield, Zap, TrendingUp, Tag
} from "lucide-react";

const NAV_LINKS = [
  { label: "Marketplace", href: "/marketplace" },
  { label: "Sneakers", href: "/marketplace?category=sneakers" },
  { label: "Streetwear", href: "/marketplace?category=streetwear" },
  {
    label: "Auction", href: "/auction",
    badge: "LIVE",
  },
  { label: "Pre-Order", href: "/marketplace?type=preorder" },
  { label: "Sell", href: "/seller" },
  { label: "Community", href: "/community" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const location = useLocation();

  const suggestions = searchQuery.length > 1
    ? [
      `Jordan 1 ${searchQuery}`,
      `Yeezy ${searchQuery}`,
      `Dunk Low ${searchQuery}`,
      `Off-White ${searchQuery}`,
    ]
    : [];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#080808]/95 backdrop-blur-xl border-b border-white/[0.06]">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        {/* Top bar */}
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded bg-[#10B981] flex items-center justify-center">
              <Shield className="w-4 h-4 text-[#080808]" strokeWidth={2.5} />
            </div>
            <span
              className="text-white tracking-[0.12em] uppercase"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "22px", fontWeight: 800 }}
            >
              SOLEVAULT
            </span>
          </Link>

          {/* Nav links — desktop */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`relative flex items-center gap-1.5 px-3 py-1.5 text-sm transition-colors duration-200 rounded-md ${
                  location.pathname === link.href
                    ? "text-[#10B981]"
                    : "text-[#A1A1AA] hover:text-white"
                }`}
                style={{ fontFamily: "'Inter', sans-serif", fontWeight: 500 }}
              >
                {link.label}
                {link.badge && (
                  <span className="bg-[#10B981] text-[#080808] text-[9px] font-bold px-1.5 py-0.5 rounded-sm tracking-wider">
                    {link.badge}
                  </span>
                )}
              </Link>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <div className="relative">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="w-9 h-9 rounded-lg bg-white/[0.05] hover:bg-white/[0.08] flex items-center justify-center text-[#A1A1AA] hover:text-white transition-colors"
              >
                <Search className="w-4 h-4" />
              </button>
              {searchOpen && (
                <div className="absolute right-0 top-12 w-80 bg-[#111111] border border-white/[0.08] rounded-xl shadow-2xl overflow-hidden">
                  <div className="flex items-center gap-2 px-3 py-2.5 border-b border-white/[0.06]">
                    <Search className="w-4 h-4 text-[#71717A] shrink-0" />
                    <input
                      autoFocus
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Cari sneaker, brand, SKU..."
                      className="w-full bg-transparent text-sm text-white placeholder-[#52525B] outline-none"
                    />
                    {searchQuery && (
                      <button onClick={() => setSearchQuery("")} className="text-[#52525B] hover:text-white">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                  {suggestions.length > 0 ? (
                    <div className="py-1.5">
                      {suggestions.map((s) => (
                        <button key={s} className="w-full flex items-center gap-2.5 px-3 py-2 text-sm text-[#A1A1AA] hover:text-white hover:bg-white/[0.04] transition-colors text-left">
                          <TrendingUp className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                          {s}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="py-3 px-3">
                      <p className="text-xs text-[#52525B] mb-2 uppercase tracking-wider">Pencarian Populer</p>
                      {["Jordan 1 Chicago", "Yeezy Zebra", "Dunk Low Panda", "Supreme Box Logo"].map((s) => (
                        <button key={s} className="w-full flex items-center gap-2.5 px-0 py-1.5 text-sm text-[#A1A1AA] hover:text-white transition-colors text-left">
                          <Tag className="w-3.5 h-3.5 text-[#52525B] shrink-0" />
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <button className="w-9 h-9 rounded-lg bg-white/[0.05] hover:bg-white/[0.08] flex items-center justify-center text-[#A1A1AA] hover:text-white transition-colors relative">
              <Heart className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#10B981] rounded-full" />
            </button>

            <button className="w-9 h-9 rounded-lg bg-white/[0.05] hover:bg-white/[0.08] flex items-center justify-center text-[#A1A1AA] hover:text-white transition-colors relative">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-[#EF4444] rounded-full" />
            </button>

            <button className="w-9 h-9 rounded-lg bg-white/[0.05] hover:bg-white/[0.08] flex items-center justify-center text-[#A1A1AA] hover:text-white transition-colors">
              <ShoppingBag className="w-4 h-4" />
            </button>

            <Link
              to="/auth"
              className="hidden md:flex items-center gap-2 h-9 px-4 rounded-lg bg-[#10B981] hover:bg-[#059669] text-[#080808] text-sm transition-colors"
              style={{ fontWeight: 600 }}
            >
              <User className="w-3.5 h-3.5" />
              Masuk
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-9 h-9 rounded-lg bg-white/[0.05] flex items-center justify-center text-[#A1A1AA] hover:text-white"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#080808] border-t border-white/[0.06]">
          <nav className="max-w-[1440px] mx-auto px-4 py-3 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-[#A1A1AA] hover:text-white hover:bg-white/[0.04] transition-colors"
              >
                {link.label}
                {link.badge && (
                  <span className="bg-[#10B981] text-[#080808] text-[9px] font-bold px-1.5 py-0.5 rounded-sm tracking-wider">
                    {link.badge}
                  </span>
                )}
              </Link>
            ))}
            <Link
              to="/auth"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 h-10 px-4 rounded-lg bg-[#10B981] text-[#080808] text-sm font-semibold"
            >
              <User className="w-4 h-4" />
              Masuk / Daftar
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
