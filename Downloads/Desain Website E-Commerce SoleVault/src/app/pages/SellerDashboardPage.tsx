import { useState } from "react";
import {
  TrendingUp, Package, DollarSign, Star, Eye, ChevronRight,
  Plus, BarChart3, Settings, Bell, ShoppingBag, Award, Users, ArrowUpRight
} from "lucide-react";
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import { formatPrice } from "../data/mockData";

const REVENUE_DATA = [
  { day: "Sen", revenue: 3200000 },
  { day: "Sel", revenue: 4800000 },
  { day: "Rab", revenue: 2900000 },
  { day: "Kam", revenue: 6500000 },
  { day: "Jum", revenue: 8200000 },
  { day: "Sab", revenue: 11400000 },
  { day: "Min", revenue: 9100000 },
];

const MONTHLY_DATA = [
  { month: "Jan", sales: 42 },
  { month: "Feb", sales: 67 },
  { month: "Mar", sales: 53 },
  { month: "Apr", sales: 89 },
  { month: "Mei", sales: 112 },
  { month: "Jun", sales: 134 },
];

const MY_LISTINGS = [
  {
    id: "1",
    name: "Air Jordan 1 Chicago Lost & Found",
    price: 4200000,
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=100&h=100&fit=crop&auto=format",
    views: 2341,
    wishlist: 187,
    status: "active",
    sold: false,
  },
  {
    id: "2",
    name: "Supreme Box Logo Hoodie Black FW23",
    price: 5800000,
    image: "https://images.unsplash.com/photo-1532332248682-206cc786359f?w=100&h=100&fit=crop&auto=format",
    views: 4210,
    wishlist: 412,
    status: "active",
    sold: false,
  },
  {
    id: "3",
    name: "Yeezy Boost 350 V2 Zebra US 10",
    price: 3100000,
    image: "https://images.unsplash.com/photo-1611510338559-2f463335092c?w=100&h=100&fit=crop&auto=format",
    views: 1876,
    wishlist: 134,
    status: "sold",
    sold: true,
  },
];

const TRANSACTIONS = [
  { id: "#SV-28941", item: "Jordan 1 Chicago", buyer: "reza_k***", amount: 4200000, date: "9 Jun 2026", status: "delivered" },
  { id: "#SV-28802", item: "Supreme Hoodie FW23", buyer: "dian_p***", amount: 5800000, date: "7 Jun 2026", status: "in_legit" },
  { id: "#SV-28644", item: "Yeezy Zebra US 9", buyer: "arya_s***", amount: 3100000, date: "5 Jun 2026", status: "shipped" },
  { id: "#SV-28401", item: "NB 550 White Green", buyer: "feby_w***", amount: 1750000, date: "2 Jun 2026", status: "delivered" },
];

const STATUS_MAP: Record<string, { label: string; color: string }> = {
  delivered: { label: "Terkirim", color: "text-[#10B981] bg-[#10B981]/10 border-[#10B981]/25" },
  in_legit: { label: "Legit Check", color: "text-amber-400 bg-amber-400/10 border-amber-400/25" },
  shipped: { label: "Pengiriman", color: "text-blue-400 bg-blue-400/10 border-blue-400/25" },
};

const SIDEBAR_ITEMS = [
  { icon: BarChart3, label: "Dashboard", active: true },
  { icon: Package, label: "Listing Saya" },
  { icon: ShoppingBag, label: "Pesanan" },
  { icon: DollarSign, label: "Pendapatan" },
  { icon: Users, label: "Pembeli" },
  { icon: Bell, label: "Notifikasi" },
  { icon: Settings, label: "Pengaturan" },
];

export function SellerDashboardPage() {
  const [activeNav, setActiveNav] = useState("Dashboard");

  return (
    <div className="min-h-screen bg-[#080808] pt-16 flex">
      {/* Sidebar */}
      <aside className="hidden lg:flex flex-col w-56 shrink-0 bg-[#0A0A0A] border-r border-white/[0.06] p-4">
        <div className="mb-6">
          <div className="flex items-center gap-3 p-3 bg-[#111111] border border-white/[0.06] rounded-xl">
            <div className="w-10 h-10 rounded-lg bg-[#10B981]/15 border border-[#10B981]/25 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-[#10B981]" />
            </div>
            <div>
              <p className="text-white text-sm font-semibold">SneakerVault ID</p>
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 text-amber-400" fill="currentColor" />
                <span className="text-[#71717A] text-xs">4.97 • Top Seller</span>
              </div>
            </div>
          </div>
        </div>

        <nav className="space-y-1 flex-1">
          {SIDEBAR_ITEMS.map(({ icon: Icon, label, active }) => (
            <button
              key={label}
              onClick={() => setActiveNav(label)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                activeNav === label
                  ? "bg-[#10B981]/10 text-[#10B981] border border-[#10B981]/20"
                  : "text-[#71717A] hover:text-white hover:bg-white/[0.04]"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </button>
          ))}
        </nav>

        <button className="mt-4 w-full flex items-center justify-center gap-2 h-10 rounded-xl bg-[#10B981] hover:bg-[#059669] text-[#080808] text-sm transition-colors"
          style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>
          <Plus className="w-4 h-4" /> Tambah Listing
        </button>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0 p-6 overflow-y-auto">
        <div className="max-w-5xl">
          <div className="flex items-center justify-between mb-7">
            <div>
              <h1 className="text-white"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "28px", fontWeight: 800, textTransform: "uppercase" }}>
                Dashboard Seller
              </h1>
              <p className="text-[#71717A] text-sm">Juni 2026 • SOLEVAULT Partner</p>
            </div>
            <button className="flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[#111111] border border-white/[0.08] text-[#A1A1AA] text-sm hover:text-white transition-colors">
              <Plus className="w-4 h-4" /> Listing Baru
            </button>
          </div>

          {/* Stats cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
            {[
              { label: "Pendapatan Bulan Ini", value: "Rp 48.7M", change: "+23.4%", icon: DollarSign, up: true },
              { label: "Total Terjual", value: "134 item", change: "+19.5%", icon: Package, up: true },
              { label: "Rating Penjual", value: "4.97 / 5", change: "+0.02", icon: Star, up: true },
              { label: "Total Pengunjung", value: "12,847", change: "+8.3%", icon: Eye, up: true },
            ].map(({ label, value, change, icon: Icon, up }) => (
              <div key={label} className="bg-[#111111] border border-white/[0.06] rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[#71717A] text-xs">{label}</span>
                  <div className="w-8 h-8 rounded-lg bg-[#10B981]/10 border border-[#10B981]/15 flex items-center justify-center">
                    <Icon className="w-4 h-4 text-[#10B981]" />
                  </div>
                </div>
                <div className="text-white mb-1"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "22px", fontWeight: 700 }}>
                  {value}
                </div>
                <span className={`text-xs flex items-center gap-1 ${up ? "text-[#10B981]" : "text-red-400"}`}>
                  <ArrowUpRight className="w-3 h-3" /> {change} bulan lalu
                </span>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-7">
            <div className="lg:col-span-2 bg-[#111111] border border-white/[0.06] rounded-xl p-5">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-white font-semibold">Pendapatan 7 Hari Terakhir</h3>
                <span className="text-[#10B981] text-sm font-semibold">Rp 46.1M total</span>
              </div>
              <ResponsiveContainer width="100%" height={160}>
                <AreaChart data={REVENUE_DATA}>
                  <defs>
                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10B981" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#52525B", fontSize: 11 }} />
                  <Tooltip formatter={(v: number) => [formatPrice(v), "Pendapatan"]}
                    contentStyle={{ background: "#161616", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px", color: "#fff", fontSize: 12 }} />
                  <Area type="monotone" dataKey="revenue" stroke="#10B981" strokeWidth={2} fill="url(#revGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5">
              <h3 className="text-white font-semibold mb-5">Penjualan Bulanan</h3>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={MONTHLY_DATA} barCategoryGap="40%">
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#52525B", fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: "#161616", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px", color: "#fff", fontSize: 12 }} />
                  <Bar dataKey="sales" fill="#10B981" radius={[4, 4, 0, 0]} opacity={0.85} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* My listings */}
          <div className="bg-[#111111] border border-white/[0.06] rounded-xl overflow-hidden mb-5">
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
              <h3 className="text-white font-semibold">Listing Aktif</h3>
              <button className="flex items-center gap-1 text-[#10B981] text-xs hover:underline">
                Lihat Semua <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="divide-y divide-white/[0.04]">
              {MY_LISTINGS.map((item) => (
                <div key={item.id} className="flex items-center gap-4 px-5 py-4">
                  <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#161616] shrink-0">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium line-clamp-1">{item.name}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-[#71717A] text-xs flex items-center gap-1"><Eye className="w-3 h-3" /> {item.views.toLocaleString()}</span>
                      <span className="text-[#71717A] text-xs flex items-center gap-1"><TrendingUp className="w-3 h-3" /> {item.wishlist} wishlist</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-[#10B981] font-semibold text-sm mb-1"
                      style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "16px" }}>
                      {formatPrice(item.price)}
                    </p>
                    <span className={`text-[10px] px-2 py-0.5 rounded border font-semibold ${
                      item.sold ? "text-[#71717A] bg-[#1E1E1E] border-white/[0.1]" : "text-[#10B981] bg-[#10B981]/10 border-[#10B981]/25"
                    }`}>
                      {item.sold ? "TERJUAL" : "AKTIF"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Transactions */}
          <div className="bg-[#111111] border border-white/[0.06] rounded-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
              <h3 className="text-white font-semibold">Transaksi Terbaru</h3>
              <button className="flex items-center gap-1 text-[#10B981] text-xs hover:underline">
                Semua Transaksi <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/[0.04]">
                    {["ID", "Produk", "Pembeli", "Jumlah", "Tanggal", "Status"].map((h) => (
                      <th key={h} className="text-left px-5 py-3 text-[#52525B] text-xs uppercase tracking-wider font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {TRANSACTIONS.map((tx) => (
                    <tr key={tx.id} className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors">
                      <td className="px-5 py-3 text-[#71717A] text-xs font-mono">{tx.id}</td>
                      <td className="px-5 py-3 text-white text-sm">{tx.item}</td>
                      <td className="px-5 py-3 text-[#A1A1AA] text-sm">{tx.buyer}</td>
                      <td className="px-5 py-3 text-[#10B981] text-sm font-semibold"
                        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                        {formatPrice(tx.amount)}
                      </td>
                      <td className="px-5 py-3 text-[#71717A] text-xs">{tx.date}</td>
                      <td className="px-5 py-3">
                        <span className={`text-[10px] px-2 py-1 rounded border font-semibold ${STATUS_MAP[tx.status]?.color}`}>
                          {STATUS_MAP[tx.status]?.label}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
