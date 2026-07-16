import { useState } from "react";
import { useParams, Link } from "react-router";
import {
  Shield, Heart, Share2, Star, TrendingUp, ChevronRight,
  CheckCircle, Clock, Package, ZoomIn, Eye, Award, MessageCircle, ArrowRight
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { PRODUCTS, PRICE_HISTORY, formatPrice } from "../data/mockData";

const SIZES = ["US 7", "US 7.5", "US 8", "US 8.5", "US 9", "US 9.5", "US 10", "US 10.5", "US 11", "US 12"];

const LEGIT_STEPS = [
  { step: "Penerimaan", desc: "Barang diterima dan dicek keaslian secara visual", status: "done" },
  { step: "Pemeriksaan Box", desc: "Box, label, dan aksesori original diperiksa detail", status: "done" },
  { step: "Detail Material", desc: "Bahan, jahitan, dan finishing diperiksa di bawah UV light", status: "done" },
  { step: "Verifikasi SKU", desc: "SKU dan barcode diverifikasi dengan database resmi", status: "done" },
  { step: "Foto Dokumentasi", desc: "12 foto dari berbagai sudut diambil untuk rekam jejak", status: "done" },
  { step: "Sertifikasi", desc: "Stiker SOLEVAULT Verified ditempelkan pada box", status: "done" },
];

const RELATED_IMAGES = [
  "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=200&h=200&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1611510338559-2f463335092c?w=200&h=200&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1670105084645-d4e3c9800776?w=200&h=200&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1602231379593-b85a472e3c99?w=200&h=200&fit=crop&auto=format",
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload?.length) {
    return (
      <div className="bg-[#161616] border border-white/[0.1] rounded-lg px-3 py-2">
        <p className="text-[#10B981] text-sm font-bold">{formatPrice(payload[0].value)}</p>
        <p className="text-[#71717A] text-xs">{payload[0].payload.month}</p>
      </div>
    );
  }
  return null;
};

export function ProductDetailPage() {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  const [wishlisted, setWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState("detail");

  return (
    <div className="min-h-screen bg-[#080808] pt-16">
      {/* Breadcrumb */}
      <div className="border-b border-white/[0.06]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-3 flex items-center gap-1.5 text-xs text-[#52525B]">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/marketplace" className="hover:text-white transition-colors">Marketplace</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-[#A1A1AA] line-clamp-1">{product.name}</span>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16 mb-16">
          {/* Images */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-[#111111] rounded-2xl overflow-hidden group border border-white/[0.06]">
              <img
                src={RELATED_IMAGES[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <button className="absolute top-4 right-4 w-9 h-9 rounded-lg bg-black/50 backdrop-blur-sm text-white/70 hover:text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                <ZoomIn className="w-4 h-4" />
              </button>
              {product.verified && (
                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 bg-[#10B981]/15 backdrop-blur-sm border border-[#10B981]/30 rounded-lg px-3 py-1.5">
                  <Shield className="w-3.5 h-3.5 text-[#10B981]" strokeWidth={2.5} />
                  <span className="text-[#10B981] text-xs font-bold tracking-wider">SOLEVAULT VERIFIED</span>
                </div>
              )}
            </div>
            <div className="grid grid-cols-4 gap-3">
              {RELATED_IMAGES.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                    activeImage === i ? "border-[#10B981]" : "border-transparent hover:border-white/[0.2]"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="text-[#10B981] text-xs font-bold px-2 py-0.5 bg-[#10B981]/10 rounded"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                  {product.brand}
                </span>
                <span className="text-[#52525B] text-xs">{product.sku}</span>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={() => setWishlisted(!wishlisted)}
                  className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-all ${
                    wishlisted ? "bg-red-500/15 border-red-500/40 text-red-400" : "border-white/[0.1] text-[#71717A] hover:text-white hover:border-white/[0.2]"
                  }`}>
                  <Heart className="w-4 h-4" fill={wishlisted ? "currentColor" : "none"} />
                </button>
                <button className="w-9 h-9 rounded-lg border border-white/[0.1] flex items-center justify-center text-[#71717A] hover:text-white hover:border-white/[0.2] transition-all">
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <h1 className="text-white mb-1"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(24px, 3vw, 36px)", fontWeight: 800, textTransform: "uppercase", letterSpacing: "-0.01em" }}>
              {product.name}
            </h1>
            <p className="text-[#71717A] text-sm mb-6">{product.colorway}</p>

            {/* Price box */}
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5 mb-6">
              <div className="flex items-end gap-4 mb-3">
                <div>
                  <p className="text-[#52525B] text-xs uppercase tracking-wider mb-1">Harga Pasar</p>
                  <div className="text-[#10B981]"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "36px", fontWeight: 800, letterSpacing: "-0.01em" }}>
                    {formatPrice(product.price)}
                  </div>
                </div>
                <div className="pb-1.5">
                  <span className="flex items-center gap-1 text-[#10B981] text-sm">
                    <TrendingUp className="w-3.5 h-3.5" />
                    +{product.priceChange}% (30 hari)
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <div>
                  <span className="text-[#52525B] text-xs block">Retail</span>
                  <span className="text-[#A1A1AA] line-through">{formatPrice(product.originalPrice)}</span>
                </div>
                <div>
                  <span className="text-[#52525B] text-xs block">Premium</span>
                  <span className="text-[#10B981] font-semibold">
                    +{Math.round(((product.price - product.originalPrice) / product.originalPrice) * 100)}%
                  </span>
                </div>
                <div>
                  <span className="text-[#52525B] text-xs block">Wishlist</span>
                  <span className="text-white">{product.wishlist.toLocaleString("id-ID")}</span>
                </div>
              </div>
            </div>

            {/* Size selector */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-white text-sm font-semibold">Pilih Ukuran</span>
                <button className="text-[#10B981] text-xs hover:underline">Panduan Ukuran</button>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {SIZES.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`h-10 rounded-lg border text-sm transition-all ${
                      selectedSize === s
                        ? "bg-[#10B981]/15 border-[#10B981]/60 text-[#10B981] font-semibold"
                        : "border-white/[0.1] text-[#A1A1AA] hover:border-white/[0.2] hover:text-white"
                    }`}
                  >
                    {s.replace("US ", "")}
                  </button>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            <div className="space-y-3 mb-6">
              <button
                className={`w-full h-12 rounded-xl text-sm transition-all ${
                  selectedSize
                    ? "bg-[#10B981] hover:bg-[#059669] text-[#080808] hover:scale-[1.01] active:scale-[0.99]"
                    : "bg-[#10B981]/50 text-[#080808]/70 cursor-not-allowed"
                }`}
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", fontSize: "15px" }}
              >
                {selectedSize ? `Beli Sekarang — ${formatPrice(product.price)}` : "Pilih Ukuran Terlebih Dahulu"}
              </button>
              <button className="w-full h-11 rounded-xl border border-white/[0.1] text-[#A1A1AA] text-sm hover:border-white/[0.2] hover:text-white transition-all"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                Masukkan Keranjang
              </button>
            </div>

            {/* Trust indicators */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { icon: Shield, label: "Keaslian Dijamin" },
                { icon: Package, label: "Gratis Ongkir" },
                { icon: Clock, label: "Pengiriman 3-5 Hari" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-1.5 bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-3 text-center">
                  <Icon className="w-4 h-4 text-[#10B981]" />
                  <span className="text-[#A1A1AA] text-[10px] leading-tight">{label}</span>
                </div>
              ))}
            </div>

            {/* Seller info */}
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#10B981]/15 border border-[#10B981]/25 flex items-center justify-center">
                  <Award className="w-5 h-5 text-[#10B981]" />
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{product.sellerName}</p>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 text-amber-400" fill="currentColor" />
                    <span className="text-[#A1A1AA] text-xs">{product.sellerRating} • {product.sold} terjual</span>
                  </div>
                </div>
              </div>
              <button className="flex items-center gap-1.5 h-8 px-3 rounded-lg border border-white/[0.1] text-[#A1A1AA] text-xs hover:text-white hover:border-white/[0.2] transition-colors">
                <MessageCircle className="w-3.5 h-3.5" />
                Chat
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-white/[0.06] mb-8">
          <div className="flex items-center gap-0">
            {["detail", "harga", "legitcheck"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`h-10 px-5 text-sm border-b-2 transition-all capitalize ${
                  activeTab === tab
                    ? "border-[#10B981] text-white"
                    : "border-transparent text-[#71717A] hover:text-white"
                }`}
                style={{ fontWeight: activeTab === tab ? 600 : 400 }}
              >
                {tab === "harga" ? "Histori Harga" : tab === "legitcheck" ? "Legit Check" : "Detail Produk"}
              </button>
            ))}
          </div>
        </div>

        {activeTab === "detail" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-white font-semibold mb-4">Spesifikasi Produk</h3>
              <dl className="space-y-3">
                {[
                  { label: "Brand", value: product.brand },
                  { label: "Model", value: product.name },
                  { label: "Colorway", value: product.colorway },
                  { label: "SKU", value: product.sku },
                  { label: "Kondisi", value: product.condition === "DS" ? "Deadstock (Brand New)" : product.condition },
                  { label: "Ukuran Tersedia", value: "US 7 – US 12" },
                  { label: "Kategori", value: "Sneakers / Basketball" },
                ].map(({ label, value }) => (
                  <div key={label} className="flex items-center justify-between py-2.5 border-b border-white/[0.04]">
                    <dt className="text-[#71717A] text-sm">{label}</dt>
                    <dd className="text-white text-sm font-medium">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4">Deskripsi</h3>
              <p className="text-[#A1A1AA] text-sm leading-relaxed mb-4">
                {product.name} dalam colorway {product.colorway} adalah salah satu sneaker paling ikonik yang pernah dirilis. Kondisi {product.condition} (Deadstock), tidak pernah digunakan, lengkap dengan box original, kartu, dan semua aksesori.
              </p>
              <p className="text-[#A1A1AA] text-sm leading-relaxed">
                Setiap unit telah melalui proses verifikasi 6-tahap oleh tim SOLEVAULT Legit Check untuk memastikan keaslian 100%.
              </p>
            </div>
          </div>
        )}

        {activeTab === "harga" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-white font-semibold">Grafik Histori Harga</h3>
              <div className="flex items-center gap-1 bg-[#111111] border border-white/[0.08] rounded-lg p-0.5">
                {["1B", "3B", "6B", "1T"].map((p) => (
                  <button key={p} className={`h-7 px-3 rounded-md text-xs transition-colors ${p === "6B" ? "bg-[#10B981]/15 text-[#10B981]" : "text-[#71717A] hover:text-white"}`}>
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-6">
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={PRICE_HISTORY}>
                  <defs>
                    <linearGradient id="emeraldGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#10B981" stopOpacity={0.3} />
                      <stop offset="100%" stopColor="#10B981" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#52525B", fontSize: 11 }} />
                  <YAxis hide />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="price" stroke="#10B981" strokeWidth={2} fill="url(#emeraldGrad)" dot={{ fill: "#10B981", r: 4, strokeWidth: 0 }} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {activeTab === "legitcheck" && (
          <div>
            <div className="flex items-center gap-3 mb-8 bg-[#10B981]/10 border border-[#10B981]/20 rounded-xl p-5">
              <Shield className="w-8 h-8 text-[#10B981] shrink-0" />
              <div>
                <h3 className="text-white font-semibold">Produk ini telah VERIFIED AUTHENTIC</h3>
                <p className="text-[#71717A] text-sm">Diverifikasi pada 3 Juni 2026 oleh Tim Legit Check SOLEVAULT</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {LEGIT_STEPS.map((step, i) => (
                <div key={i} className="flex items-start gap-3 bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-4">
                  <div className="w-6 h-6 rounded-full bg-[#10B981] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle className="w-3.5 h-3.5 text-[#080808]" strokeWidth={2.5} />
                  </div>
                  <div>
                    <p className="text-white text-sm font-semibold">{step.step}</p>
                    <p className="text-[#71717A] text-xs mt-0.5">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
