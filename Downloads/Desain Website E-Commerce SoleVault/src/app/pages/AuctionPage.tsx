import { useState, useEffect } from "react";
import { Flame, Eye, Users, ArrowUp, Shield, Clock, ChevronRight, TrendingUp, Gavel } from "lucide-react";
import { AUCTION_ITEMS, BID_HISTORY, formatPrice } from "../data/mockData";

function CountdownTimer({ endTime, large }: { endTime: Date; large?: boolean }) {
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
    <div className="flex items-center gap-2">
      {[{ v: timeLeft.h, l: "Jam" }, { v: timeLeft.m, l: "Menit" }, { v: timeLeft.s, l: "Detik" }].map(({ v, l }, i) => (
        <span key={i} className="flex items-center gap-2">
          <span className={`flex flex-col items-center bg-[#111111] border border-white/[0.1] rounded-lg ${large ? "w-16 py-2.5" : "w-10 py-1.5"}`}>
            <span
              className={`text-white font-mono font-bold ${large ? "text-3xl" : "text-lg"}`}
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              {String(v).padStart(2, "0")}
            </span>
            {large && <span className="text-[#52525B] text-[9px] uppercase tracking-widest mt-0.5">{l}</span>}
          </span>
          {i < 2 && <span className={`text-[#52525B] font-bold ${large ? "text-xl" : "text-base"}`}>:</span>}
        </span>
      ))}
    </div>
  );
}

export function AuctionPage() {
  const [featured] = useState(AUCTION_ITEMS[0]);
  const [bidAmount, setBidAmount] = useState(featured.currentBid + 500000);
  const [bids, setBids] = useState(BID_HISTORY);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const placeBid = () => {
    if (bidAmount <= featured.currentBid) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setBids((prev) => [{
        user: "Kamu",
        amount: bidAmount,
        time: "Baru saja",
      }, ...prev]);
      setBidAmount(bidAmount + 500000);
      setIsSubmitting(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#080808] pt-16">
      {/* Header */}
      <div className="border-b border-white/[0.06] bg-[#0A0A0A]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-6 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-red-400 text-xs uppercase tracking-widest" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600 }}>
                Live Auction
              </span>
            </div>
            <h1 className="text-white"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "32px", fontWeight: 800, textTransform: "uppercase" }}>
              Lelang Berlangsung
            </h1>
          </div>
          <div className="hidden md:flex items-center gap-4 text-sm text-[#71717A]">
            <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-[#10B981]" /> 2,341 penonton aktif</span>
            <span className="flex items-center gap-1.5"><Gavel className="w-4 h-4 text-[#10B981]" /> 139 penawaran hari ini</span>
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8">
        {/* Featured auction */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-16">
          {/* Left: image + info */}
          <div className="lg:col-span-3 space-y-5">
            <div className="relative rounded-2xl overflow-hidden bg-[#111111] border border-white/[0.06] aspect-[4/3]">
              <img
                src={featured.image}
                alt={featured.name}
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/80 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <div className="flex items-center gap-1.5 bg-red-500/90 backdrop-blur-sm rounded-md px-2.5 py-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  <span className="text-white text-xs font-bold tracking-wider">LIVE</span>
                </div>
                <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-sm rounded-md px-2.5 py-1.5">
                  <Eye className="w-3.5 h-3.5 text-white/70" />
                  <span className="text-white text-xs">{featured.watchers} watching</span>
                </div>
              </div>
              {featured.verified && (
                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 bg-[#10B981]/15 backdrop-blur-sm border border-[#10B981]/30 rounded-lg px-3 py-1.5">
                  <Shield className="w-3.5 h-3.5 text-[#10B981]" strokeWidth={2.5} />
                  <span className="text-[#10B981] text-xs font-bold tracking-wider">VERIFIED AUTHENTIC</span>
                </div>
              )}
            </div>

            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[#71717A] text-xs uppercase tracking-wider mb-1">Kolaborasi Terbatas</p>
                  <h2 className="text-white mb-1"
                    style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "26px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "-0.01em" }}>
                    {featured.name}
                  </h2>
                  <p className="text-[#71717A] text-sm">{featured.size} • {featured.condition} • {featured.bids} penawaran</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-[#52525B] text-xs mb-1">Mulai dari</p>
                  <p className="text-[#A1A1AA] text-sm line-through">{formatPrice(featured.startingBid)}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: bidding */}
          <div className="lg:col-span-2 space-y-4">
            {/* Timer */}
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-4 h-4 text-red-400" />
                <span className="text-red-400 text-xs font-semibold uppercase tracking-wider">Lelang Berakhir Dalam</span>
              </div>
              <CountdownTimer endTime={featured.endTime} large />
            </div>

            {/* Current bid */}
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl p-5">
              <p className="text-[#71717A] text-xs uppercase tracking-wider mb-2">Penawaran Tertinggi Saat Ini</p>
              <div className="text-[#10B981] mb-1"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "36px", fontWeight: 800, letterSpacing: "-0.01em" }}>
                {formatPrice(bids[0]?.amount || featured.currentBid)}
              </div>
              <p className="text-[#52525B] text-xs">oleh {bids[0]?.user || "sv_user"} • {bids[0]?.time}</p>

              {/* Quick bid amounts */}
              <div className="grid grid-cols-3 gap-2 my-4">
                {[500000, 1000000, 2000000].map((add) => (
                  <button
                    key={add}
                    onClick={() => setBidAmount((bids[0]?.amount || featured.currentBid) + add)}
                    className="h-8 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[#A1A1AA] text-xs hover:bg-white/[0.07] hover:text-white transition-colors"
                  >
                    +{formatPrice(add).replace("Rp ", "Rp ")}
                  </button>
                ))}
              </div>

              {/* Bid input */}
              <div className="flex items-center gap-2">
                <div className="flex-1 bg-[#111111] border border-white/[0.1] rounded-xl px-3 py-2.5 flex items-center gap-2">
                  <span className="text-[#52525B] text-sm shrink-0">Rp</span>
                  <input
                    type="number"
                    value={bidAmount}
                    onChange={(e) => setBidAmount(Number(e.target.value))}
                    className="w-full bg-transparent text-white text-sm outline-none"
                  />
                </div>
                <button
                  onClick={placeBid}
                  disabled={isSubmitting || bidAmount <= (bids[0]?.amount || featured.currentBid)}
                  className={`h-11 px-5 rounded-xl text-sm font-bold transition-all ${
                    !isSubmitting && bidAmount > (bids[0]?.amount || featured.currentBid)
                      ? "bg-[#10B981] hover:bg-[#059669] text-[#080808] hover:scale-[1.02]"
                      : "bg-[#10B981]/40 text-[#080808]/60 cursor-not-allowed"
                  }`}
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.06em", textTransform: "uppercase" }}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-1.5">
                      <span className="w-3.5 h-3.5 border-2 border-[#080808]/30 border-t-[#080808] rounded-full animate-spin" />
                      Proses
                    </span>
                  ) : "Tawar"}
                </button>
              </div>

              {bidAmount <= (bids[0]?.amount || featured.currentBid) && (
                <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                  <ArrowUp className="w-3 h-3" />
                  Penawaran harus lebih tinggi dari {formatPrice(bids[0]?.amount || featured.currentBid)}
                </p>
              )}
            </div>

            {/* Bid history */}
            <div className="bg-[#0D0D0D] border border-white/[0.06] rounded-xl overflow-hidden">
              <div className="px-5 py-3 border-b border-white/[0.06] flex items-center justify-between">
                <span className="text-white text-sm font-semibold">Riwayat Penawaran</span>
                <span className="text-[#52525B] text-xs">{bids.length} penawaran</span>
              </div>
              <div className="divide-y divide-white/[0.04]">
                {bids.slice(0, 6).map((bid, i) => (
                  <div key={i} className={`flex items-center justify-between px-5 py-3 ${i === 0 ? "bg-[#10B981]/[0.05]" : ""}`}>
                    <div className="flex items-center gap-2">
                      {i === 0 && <TrendingUp className="w-3.5 h-3.5 text-[#10B981]" />}
                      <span className={`text-sm ${i === 0 ? "text-[#10B981] font-semibold" : "text-[#A1A1AA]"}`}>{bid.user}</span>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-semibold ${i === 0 ? "text-[#10B981]" : "text-white"}`}
                        style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                        {formatPrice(bid.amount)}
                      </p>
                      <p className="text-[#52525B] text-[10px]">{bid.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Other auctions */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-white"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "28px", fontWeight: 800, textTransform: "uppercase" }}>
              Lelang Lainnya
            </h2>
            <button className="flex items-center gap-1 text-[#10B981] text-sm hover:gap-2 transition-all">
              Lihat Semua <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {AUCTION_ITEMS.slice(1).map((item) => (
              <div key={item.id} className="flex items-center gap-4 bg-[#111111] border border-white/[0.06] rounded-xl p-4 hover:border-white/[0.12] transition-all cursor-pointer">
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#161616] shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-red-400 text-[10px] font-bold uppercase tracking-wider">Live</span>
                  </div>
                  <p className="text-white text-sm font-medium line-clamp-1 mb-1">{item.name}</p>
                  <p className="text-[#52525B] text-xs mb-2">{item.size} • {item.bids} penawaran</p>
                  <div className="flex items-center justify-between">
                    <span className="text-[#10B981] font-bold" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "16px" }}>
                      {formatPrice(item.currentBid)}
                    </span>
                    <CountdownTimer endTime={item.endTime} />
                  </div>
                </div>
                <button className="h-9 px-4 rounded-lg bg-[#10B981]/10 border border-[#10B981]/30 text-[#10B981] text-xs font-bold hover:bg-[#10B981]/20 transition-colors shrink-0"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.05em", textTransform: "uppercase" }}>
                  Tawar
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
