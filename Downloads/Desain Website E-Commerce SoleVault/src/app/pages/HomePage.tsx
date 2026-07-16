import { useState, useEffect } from "react";
import { Link } from "react-router";
import {
  Shield, TrendingUp, Users, CheckCircle, ArrowRight, ChevronRight,
  Zap, Star, Clock, Package, Award, Lock
} from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { PRODUCTS, AUCTION_ITEMS, formatPrice } from "../data/mockData";

function CountdownTimer({ endTime }: { endTime: Date }) {
  const [timeLeft, setTimeLeft] = useState({ h: 0, m: 0, s: 0 });

  useEffect(() => {
    const update = () => {
      const diff = endTime.getTime() - Date.now();
      if (diff <= 0) return;
      setTimeLeft({
        h: Math.floor(diff / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [endTime]);

  return (
    <div className="flex items-center gap-1">
      {[timeLeft.h, timeLeft.m, timeLeft.s].map((val, i) => (
        <span key={i} className="flex items-center">
          <span className="bg-[#161616] border border-white/[0.08] rounded px-1.5 py-0.5 text-white text-xs font-mono font-semibold min-w-[28px] text-center">
            {String(val).padStart(2, "0")}
          </span>
          {i < 2 && <span className="text-[#52525B] text-xs mx-0.5">:</span>}
        </span>
      ))}
    </div>
  );
}

const STATS = [
  { label: "Pengguna Aktif", value: "247K+", icon: Users, color: "text-[#10B981]" },
  { label: "Total Transaksi", value: "Rp 89M+", icon: TrendingUp, color: "text-[#10B981]" },
  { label: "Produk Terverifikasi", value: "1.2M+", icon: Shield, color: "text-[#10B981]" },
  { label: "Seller Terpercaya", value: "12K+", icon: Award, color: "text-[#10B981]" },
];

const CATEGORIES_GRID = [
  { label: "Sneakers", sub: "12,847 item", img: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=400&h=300&fit=crop&auto=format", href: "/marketplace?category=sneakers" },
  { label: "Streetwear", sub: "5,432 item", img: "https://images.unsplash.com/photo-1532332248682-206cc786359f?w=400&h=300&fit=crop&auto=format", href: "/marketplace?category=streetwear" },
  { label: "Collectibles", sub: "891 item", img: "https://images.unsplash.com/photo-1772909849803-e1c298df3fd9?w=400&h=300&fit=crop&auto=format", href: "/marketplace?category=collectibles" },
  { label: "Auction Live", sub: "47 aktif sekarang", img: "https://images.unsplash.com/photo-1579298245158-33e8f568f7d3?w=400&h=300&fit=crop&auto=format", href: "/auction", hot: true },
];

const TRUST_FEATURES = [
  { icon: Shield, title: "Legit Check Guarantee", desc: "Setiap produk diperiksa oleh tim verifikasi bersertifikat kami sebelum dikirim ke pembeli." },
  { icon: Lock, title: "Transaksi Aman 100%", desc: "Dana pembeli ditahan escrow sampai barang terverifikasi dan diterima dengan sempurna." },
  { icon: Zap, title: "Pengiriman Express", desc: "Estimasi 3-5 hari kerja ke seluruh Indonesia. Free ongkir untuk pembelian di atas Rp 1 juta." },
  { icon: Package, title: "Packaging Premium", desc: "Setiap produk dikemas dengan packaging premium khusus SOLEVAULT untuk menjaga kondisi barang." },
];

export function HomePage() {
  return (
    <div className="bg-[#080808]">

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background image with overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1552346154-21d32810aba3?w=1920&h=1080&fit=crop&auto=format"
            alt="Hero sneaker"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/80 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/40" />
        </div>

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative max-w-[1440px] mx-auto px-4 md:px-8 pt-24 pb-16 w-full">
          <div className="max-w-2xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#10B981]/10 border border-[#10B981]/25 rounded-full px-3 py-1.5 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
              <span className="text-[#10B981] text-xs font-semibold tracking-wider uppercase">
                Indonesia's #1 Premium Sneaker Marketplace
              </span>
            </div>

            {/* Headline */}
            <h1
              className="text-white mb-6 leading-[0.95]"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontSize: "clamp(56px, 8vw, 112px)",
                fontWeight: 900,
                textTransform: "uppercase",
                letterSpacing: "-0.01em",
              }}
            >
              VAULT YOUR
              <br />
              <span className="text-[#10B981]">DRIP</span>
            </h1>

            <p className="text-[#A1A1AA] text-lg leading-relaxed mb-10 max-w-lg">
              Beli, jual, dan lelang sneaker premium & streetwear koleksi terlangka. Setiap transaksi dijamin autentik dan aman.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 mb-12">
              <Link
                to="/marketplace"
                className="flex items-center gap-2 h-12 px-7 rounded-xl bg-[#10B981] hover:bg-[#059669] text-[#080808] text-sm transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", fontSize: "15px" }}
              >
                Belanja Sekarang
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/seller"
                className="flex items-center gap-2 h-12 px-7 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.1] text-white text-sm transition-all duration-200"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", fontSize: "15px" }}
              >
                Jual Barang
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-3.5">
                    <div className={`text-xl mb-1 ${stat.color}`}
                      style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, letterSpacing: "0.02em" }}>
                      {stat.value}
                    </div>
                    <div className="text-[#71717A] text-xs">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Floating product card */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:block">
          <div className="w-72 bg-[#111111]/90 backdrop-blur-xl border border-white/[0.1] rounded-2xl p-4 shadow-2xl">
            <div className="aspect-square rounded-xl overflow-hidden mb-4 bg-[#161616]">
              <img
                src="https://images.unsplash.com/photo-1611510338559-2f463335092c?w=400&h=400&fit=crop&auto=format"
                alt="Featured sneaker"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex items-center gap-1.5 mb-2">
              <Shield className="w-3.5 h-3.5 text-[#10B981]" />
              <span className="text-[#10B981] text-xs font-semibold tracking-wider">VERIFIED AUTHENTIC</span>
            </div>
            <h3 className="text-white text-sm font-medium mb-0.5">Yeezy Boost 350 V2 Zebra</h3>
            <p className="text-[#52525B] text-xs mb-3">DS • US 10 • Adidas</p>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[#10B981] font-bold"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "18px", letterSpacing: "0.02em" }}>
                  Rp 3.100.000
                </div>
                <div className="text-[#10B981] text-xs">+5.2% 30 hari</div>
              </div>
              <button className="h-9 px-4 rounded-lg bg-[#10B981] text-[#080808] text-xs font-bold hover:bg-[#059669] transition-colors"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.05em", textTransform: "uppercase" }}>
                Beli
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee ticker */}
      <div className="border-y border-white/[0.06] bg-[#0D0D0D] overflow-hidden py-3">
        <div className="flex gap-8 animate-[marquee_20s_linear_infinite] whitespace-nowrap">
          {Array(3).fill(["Jordan 1 Chicago +12.4%", "Yeezy Zebra +5.2%", "Dunk Panda -3.1%", "Supreme Box Logo +21.3%", "Off-White AF1 +45.8%", "NB 550 +8.7%", "Travis Scott AJ1 +38.2%", "Sacai Waffle +19.4%"]).flat().map((item, i) => (
            <span key={i} className="text-[#52525B] text-xs tracking-wider flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-[#10B981]/50" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Category grid */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-8 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[#10B981] text-xs uppercase tracking-widest mb-2" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>
              Kategori
            </p>
            <h2 className="text-white"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "40px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "-0.01em" }}>
              Temukan Koleksimu
            </h2>
          </div>
          <Link to="/marketplace" className="hidden md:flex items-center gap-1.5 text-[#10B981] text-sm hover:gap-2.5 transition-all">
            Lihat Semua <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES_GRID.map((cat) => (
            <Link key={cat.label} to={cat.href} className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-[#161616]">
              <img
                src={cat.img}
                alt={cat.label}
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-transparent" />
              {cat.hot && (
                <div className="absolute top-3 right-3 bg-red-500/90 text-white text-[9px] font-bold px-2 py-0.5 rounded tracking-widest"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                  LIVE NOW
                </div>
              )}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white mb-0.5"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "22px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.02em" }}>
                  {cat.label}
                </h3>
                <p className="text-[#71717A] text-xs">{cat.sub}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-8 pb-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[#10B981] text-xs uppercase tracking-widest mb-2" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>
              Trending
            </p>
            <h2 className="text-white"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "40px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "-0.01em" }}>
              Hot Right Now
            </h2>
          </div>
          <Link to="/marketplace" className="hidden md:flex items-center gap-1.5 text-[#10B981] text-sm hover:gap-2.5 transition-all">
            Semua Produk <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {PRODUCTS.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Live Auction preview */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-8 pb-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <p className="text-red-400 text-xs uppercase tracking-widest" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>
                Live Auction
              </p>
            </div>
            <h2 className="text-white"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "40px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "-0.01em" }}>
              Sedang Berlangsung
            </h2>
          </div>
          <Link to="/auction" className="hidden md:flex items-center gap-1.5 text-[#10B981] text-sm hover:gap-2.5 transition-all">
            Lihat Semua Lelang <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {AUCTION_ITEMS.map((item) => (
            <Link key={item.id} to="/auction" className="group bg-[#111111] border border-white/[0.06] rounded-xl overflow-hidden hover:border-white/[0.14] transition-all duration-300">
              <div className="relative aspect-[4/3] bg-[#161616] overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/80 to-transparent" />
                <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-red-500/90 backdrop-blur-sm rounded-md px-2 py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  <span className="text-white text-[10px] font-bold tracking-wider">LIVE</span>
                </div>
                <div className="absolute bottom-3 right-3">
                  <CountdownTimer endTime={item.endTime} />
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-white text-sm font-medium leading-snug mb-1 line-clamp-2">{item.name}</h3>
                <p className="text-[#52525B] text-xs mb-4">{item.size} • {item.condition} • {item.bids} penawaran</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[#71717A] text-[10px] uppercase tracking-wider mb-0.5">Penawaran Tertinggi</p>
                    <p className="text-[#10B981]"
                      style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "18px", fontWeight: 700 }}>
                      {formatPrice(item.currentBid)}
                    </p>
                  </div>
                  <button className="h-8 px-4 rounded-lg bg-[#10B981]/10 border border-[#10B981]/30 text-[#10B981] text-xs font-bold hover:bg-[#10B981]/20 transition-colors"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                    Tawar
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trust Features */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-8 pb-20">
        <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-2xl p-8 md:p-12">
          <div className="text-center mb-12">
            <p className="text-[#10B981] text-xs uppercase tracking-widest mb-3" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>
              Mengapa SOLEVAULT?
            </p>
            <h2 className="text-white"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "40px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "-0.01em" }}>
              Platform Yang Bisa Dipercaya
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRUST_FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div key={feat.title} className="text-center">
                  <div className="w-12 h-12 rounded-xl bg-[#10B981]/10 border border-[#10B981]/20 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-5 h-5 text-[#10B981]" />
                  </div>
                  <h3 className="text-white text-sm font-semibold mb-2">{feat.title}</h3>
                  <p className="text-[#71717A] text-xs leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-[1440px] mx-auto px-4 md:px-8 pb-20">
        <div className="relative rounded-2xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1612821745127-53855be9cbd1?w=1440&h=400&fit=crop&auto=format"
            alt="CTA background"
            className="w-full h-64 object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080808] to-[#080808]/60" />
          <div className="absolute inset-0 flex items-center justify-between px-8 md:px-16">
            <div>
              <h2 className="text-white mb-2"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, textTransform: "uppercase" }}>
                Punya Koleksi Langka?
              </h2>
              <p className="text-[#A1A1AA] text-sm max-w-md">
                Jual di SOLEVAULT dan raih harga terbaik. 247K+ kolektor aktif siap membeli koleksimu.
              </p>
            </div>
            <Link
              to="/seller"
              className="hidden sm:flex items-center gap-2 h-12 px-8 rounded-xl bg-[#10B981] hover:bg-[#059669] text-[#080808] transition-all hover:scale-[1.02]"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: "15px" }}
            >
              Mulai Jual <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
