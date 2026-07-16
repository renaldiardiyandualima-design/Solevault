import { useState } from "react";
import {
  Award, Star, Heart, Package, Clock, Shield, Users, Settings, ChevronRight, TrendingUp, MessageCircle
} from "lucide-react";
import { PRODUCTS, formatPrice } from "../data/mockData";

const BADGES = [
  { icon: Award, label: "Top Collector", color: "text-amber-400 bg-amber-400/10 border-amber-400/25" },
  { icon: Shield, label: "Verified User", color: "text-[#10B981] bg-[#10B981]/10 border-[#10B981]/25" },
  { icon: Star, label: "5-Star Buyer", color: "text-blue-400 bg-blue-400/10 border-blue-400/25" },
];

const TRANSACTION_HISTORY = [
  { id: "#SV-28941", item: "Air Jordan 1 Chicago", amount: 4200000, date: "9 Jun 2026", status: "Terima", img: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=80&h=80&fit=crop&auto=format" },
  { id: "#SV-27812", item: "Supreme Box Logo Hoodie", amount: 5800000, date: "25 Mei 2026", status: "Terima", img: "https://images.unsplash.com/photo-1532332248682-206cc786359f?w=80&h=80&fit=crop&auto=format" },
  { id: "#SV-26341", item: "Yeezy Boost 350 Zebra", amount: 3100000, date: "11 Mei 2026", status: "Selesai", img: "https://images.unsplash.com/photo-1611510338559-2f463335092c?w=80&h=80&fit=crop&auto=format" },
];

const TABS = ["Koleksi", "Wishlist", "Transaksi", "Review"];

export function UserProfilePage() {
  const [activeTab, setActiveTab] = useState("Koleksi");

  return (
    <div className="min-h-screen bg-[#080808] pt-16">
      {/* Cover */}
      <div className="relative h-48 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1772909849803-e1c298df3fd9?w=1440&h=400&fit=crop&auto=format"
          alt="Profile cover"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] to-transparent" />
      </div>

      <div className="max-w-[1440px] mx-auto px-4 md:px-8">
        {/* Profile header */}
        <div className="relative -mt-16 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-5">
            <div className="w-24 h-24 rounded-2xl bg-[#111111] border-4 border-[#080808] overflow-hidden shrink-0">
              <img
                src="https://images.unsplash.com/photo-1574427797991-b086946fa9e7?w=200&h=200&fit=crop&auto=format"
                alt="Avatar"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <h1 className="text-white"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "28px", fontWeight: 800, textTransform: "uppercase" }}>
                  @reza_kicks
                </h1>
                <div className="w-5 h-5 rounded-full bg-[#10B981] flex items-center justify-center">
                  <Shield className="w-3 h-3 text-[#080808]" strokeWidth={2.5} />
                </div>
              </div>
              <p className="text-[#71717A] text-sm mb-3">Sneaker collector & reseller from Jakarta 🇮🇩 • Est. 2019</p>
              <div className="flex flex-wrap items-center gap-2">
                {BADGES.map(({ icon: Icon, label, color }) => (
                  <div key={label} className={`flex items-center gap-1.5 border rounded-full px-2.5 py-1 text-xs font-semibold ${color}`}>
                    <Icon className="w-3 h-3" />
                    {label}
                  </div>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 mt-2 sm:mt-0">
              <button className="h-9 px-4 rounded-lg border border-white/[0.1] text-[#A1A1AA] text-sm hover:text-white hover:border-white/[0.2] transition-colors flex items-center gap-1.5">
                <MessageCircle className="w-3.5 h-3.5" /> Chat
              </button>
              <button className="h-9 px-4 rounded-lg bg-[#10B981] text-[#080808] text-sm font-semibold hover:bg-[#059669] transition-colors flex items-center gap-1.5"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                <Users className="w-3.5 h-3.5" /> Follow
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-4 sm:grid-cols-4 gap-4 mt-6">
            {[
              { label: "Koleksi", value: "47" },
              { label: "Terjual", value: "134" },
              { label: "Followers", value: "2.8K" },
              { label: "Rating", value: "4.97" },
            ].map(({ label, value }) => (
              <div key={label} className="bg-[#111111] border border-white/[0.06] rounded-xl p-3.5 text-center">
                <div className="text-white"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "22px", fontWeight: 700 }}>
                  {value}
                </div>
                <p className="text-[#71717A] text-xs mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-white/[0.06] mb-6">
          <div className="flex items-center gap-0">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`h-10 px-5 text-sm border-b-2 transition-all ${
                  activeTab === tab
                    ? "border-[#10B981] text-white font-semibold"
                    : "border-transparent text-[#71717A] hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {activeTab === "Koleksi" && (
          <div className="pb-16">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {PRODUCTS.map((p) => (
                <div key={p.id} className="bg-[#111111] border border-white/[0.06] rounded-xl overflow-hidden hover:border-white/[0.12] transition-all group cursor-pointer">
                  <div className="aspect-square bg-[#161616] overflow-hidden">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-3">
                    <p className="text-white text-xs font-medium line-clamp-1 mb-0.5">{p.name}</p>
                    <p className="text-[#52525B] text-[10px] mb-2">{p.colorway} • {p.size}</p>
                    <p className="text-[#10B981] text-xs font-bold" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                      {formatPrice(p.price)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "Wishlist" && (
          <div className="pb-16">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {PRODUCTS.slice(0, 4).map((p) => (
                <div key={p.id} className="bg-[#111111] border border-white/[0.06] rounded-xl overflow-hidden hover:border-white/[0.12] transition-all group cursor-pointer">
                  <div className="aspect-square bg-[#161616] overflow-hidden relative">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-red-500/90 flex items-center justify-center">
                      <Heart className="w-4 h-4 text-white" fill="currentColor" />
                    </div>
                  </div>
                  <div className="p-3">
                    <p className="text-white text-xs font-medium line-clamp-1 mb-0.5">{p.name}</p>
                    <p className="text-[#10B981] text-xs font-bold" style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                      {formatPrice(p.price)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "Transaksi" && (
          <div className="pb-16 space-y-3">
            {TRANSACTION_HISTORY.map((tx) => (
              <div key={tx.id} className="flex items-center gap-4 bg-[#111111] border border-white/[0.06] rounded-xl p-4 hover:border-white/[0.1] transition-all">
                <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#161616] shrink-0">
                  <img src={tx.img} alt={tx.item} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium line-clamp-1">{tx.item}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[#52525B] text-xs font-mono">{tx.id}</span>
                    <span className="text-[#52525B] text-xs">•</span>
                    <span className="text-[#52525B] text-xs">{tx.date}</span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[#10B981] font-semibold" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "16px" }}>
                    {formatPrice(tx.amount)}
                  </p>
                  <span className="text-[10px] text-[#10B981] bg-[#10B981]/10 border border-[#10B981]/25 px-2 py-0.5 rounded font-semibold">
                    {tx.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "Review" && (
          <div className="pb-16 space-y-4">
            {[4.9, 4.8, 5.0].map((rating, i) => (
              <div key={i} className="bg-[#111111] border border-white/[0.06] rounded-xl p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-[#1E1E1E] border border-white/[0.1]" />
                  <div>
                    <p className="text-white text-sm font-medium">Pembeli Terverifikasi</p>
                    <div className="flex items-center gap-1">
                      {Array(5).fill(0).map((_, j) => (
                        <Star key={j} className="w-3 h-3 text-amber-400" fill="currentColor" />
                      ))}
                    </div>
                  </div>
                  <span className="ml-auto text-[#52525B] text-xs">5 Juni 2026</span>
                </div>
                <p className="text-[#A1A1AA] text-sm leading-relaxed">
                  Seller terpercaya! Barang datang sesuai deskripsi, packaging rapi dan aman. Proses verifikasi cepat. Highly recommended!
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
