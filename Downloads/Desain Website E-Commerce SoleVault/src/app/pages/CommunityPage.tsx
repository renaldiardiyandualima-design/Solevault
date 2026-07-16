import { useState } from "react";
import { MessageSquare, Heart, Share2, TrendingUp, Users, BookOpen, ChevronRight, Plus, Eye } from "lucide-react";

const POSTS = [
  {
    id: 1,
    user: "kiki_sneakerhead",
    avatar: "https://images.unsplash.com/photo-1574427797991-b086946fa9e7?w=100&h=100&fit=crop&auto=format",
    content: "Baru dapat Jordan 1 Chicago Lost & Found size 10 dari SOLEVAULT! Verifikasi kilat, packaging premium 🔥 Legit 100%!",
    image: "https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&h=400&fit=crop&auto=format",
    likes: 412,
    comments: 87,
    time: "2 jam lalu",
    tag: "Unboxing",
  },
  {
    id: 2,
    user: "dian_collector",
    avatar: "https://images.unsplash.com/photo-1563879749063-046655493341?w=100&h=100&fit=crop&auto=format",
    content: "Thoughts on Nike SNKRS 2026? Masih kah worth buat hunt di apps atau lebih worth langsung resell di SOLEVAULT aja? Harga premium lagi tinggi banget nih.",
    image: null,
    likes: 234,
    comments: 143,
    time: "5 jam lalu",
    tag: "Diskusi",
  },
  {
    id: 3,
    user: "arya_hypeboy",
    avatar: "https://images.unsplash.com/photo-1586231912972-d0970f9ce787?w=100&h=100&fit=crop&auto=format",
    content: "Koleksi terbaru gue bulan Juni! NB 550, Dunk Panda, dan Supreme hoodie. Total investasi Rp 14M, nilai sekarang udah Rp 19M 📈",
    image: "https://images.unsplash.com/photo-1772909849803-e1c298df3fd9?w=600&h=400&fit=crop&auto=format",
    likes: 678,
    comments: 91,
    time: "1 hari lalu",
    tag: "Koleksi",
  },
];

const ARTICLES = [
  {
    title: "5 Sneaker Terlangka yang Akan Segera Dirilis Tahun 2026",
    img: "https://images.unsplash.com/photo-1579298245158-33e8f568f7d3?w=400&h=250&fit=crop&auto=format",
    author: "SOLEVAULT Editorial",
    date: "8 Jun 2026",
    reads: "12.4K",
    tag: "Trend",
  },
  {
    title: "Panduan Lengkap: Cara Investasi Sneaker Untuk Pemula",
    img: "https://images.unsplash.com/photo-1602231379593-b85a472e3c99?w=400&h=250&fit=crop&auto=format",
    author: "Reza Pratama",
    date: "5 Jun 2026",
    reads: "8.9K",
    tag: "Panduan",
  },
  {
    title: "Review: Supreme x Nike Box Logo Tee FW26 — Worth It?",
    img: "https://images.unsplash.com/photo-1532332248682-206cc786359f?w=400&h=250&fit=crop&auto=format",
    author: "Kiki Santoso",
    date: "3 Jun 2026",
    reads: "6.2K",
    tag: "Review",
  },
];

const TABS = ["Feed", "Artikel", "Forum", "Event"];

export function CommunityPage() {
  const [activeTab, setActiveTab] = useState("Feed");
  const [likedPosts, setLikedPosts] = useState<number[]>([]);

  return (
    <div className="min-h-screen bg-[#080808] pt-16">
      {/* Header */}
      <div className="border-b border-white/[0.06] bg-[#0A0A0A]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h1 className="text-white"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "32px", fontWeight: 800, textTransform: "uppercase" }}>
                Komunitas
              </h1>
              <p className="text-[#71717A] text-sm">247K+ sneakerhead tergabung</p>
            </div>
            <button className="flex items-center gap-1.5 h-9 px-4 rounded-lg bg-[#10B981] text-[#080808] text-sm hover:bg-[#059669] transition-colors"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, letterSpacing: "0.05em", textTransform: "uppercase" }}>
              <Plus className="w-4 h-4" /> Posting
            </button>
          </div>
          <div className="flex items-center gap-0">
            {TABS.map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`h-10 px-5 text-sm border-b-2 transition-all ${
                  activeTab === tab
                    ? "border-[#10B981] text-white font-semibold"
                    : "border-transparent text-[#71717A] hover:text-white"
                }`}>
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main feed */}
          <div className="lg:col-span-2 space-y-5">
            {activeTab === "Feed" && (
              <>
                {/* Create post */}
                <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-4 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#1E1E1E] shrink-0" />
                  <div className="flex-1 h-10 bg-[#161616] border border-white/[0.06] rounded-xl px-4 flex items-center text-[#52525B] text-sm cursor-pointer hover:border-white/[0.1] transition-colors">
                    Bagikan koleksi atau ceritamu...
                  </div>
                  <button className="w-10 h-10 rounded-xl bg-[#10B981]/10 border border-[#10B981]/25 flex items-center justify-center text-[#10B981] hover:bg-[#10B981]/20 transition-colors">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {POSTS.map((post) => (
                  <div key={post.id} className="bg-[#111111] border border-white/[0.06] rounded-xl overflow-hidden">
                    <div className="p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-9 h-9 rounded-full overflow-hidden bg-[#1E1E1E] shrink-0">
                          <img src={post.avatar} alt={post.user} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-white text-sm font-semibold">@{post.user}</span>
                            <span className={`text-[9px] px-1.5 py-0.5 rounded border font-bold ${
                              post.tag === "Unboxing" ? "text-amber-400 bg-amber-400/10 border-amber-400/25" :
                              post.tag === "Koleksi" ? "text-[#10B981] bg-[#10B981]/10 border-[#10B981]/25" :
                              "text-blue-400 bg-blue-400/10 border-blue-400/25"
                            }`}
                              style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.06em" }}>
                              {post.tag}
                            </span>
                          </div>
                          <span className="text-[#52525B] text-xs">{post.time}</span>
                        </div>
                      </div>
                      <p className="text-[#A1A1AA] text-sm leading-relaxed mb-3">{post.content}</p>
                    </div>
                    {post.image && (
                      <div className="aspect-video overflow-hidden">
                        <img src={post.image} alt="" className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="px-4 py-3 flex items-center gap-4 border-t border-white/[0.04]">
                      <button
                        onClick={() => setLikedPosts((prev) =>
                          prev.includes(post.id) ? prev.filter((id) => id !== post.id) : [...prev, post.id]
                        )}
                        className={`flex items-center gap-1.5 text-sm transition-colors ${
                          likedPosts.includes(post.id) ? "text-red-400" : "text-[#71717A] hover:text-white"
                        }`}
                      >
                        <Heart className="w-4 h-4" fill={likedPosts.includes(post.id) ? "currentColor" : "none"} />
                        {post.likes + (likedPosts.includes(post.id) ? 1 : 0)}
                      </button>
                      <button className="flex items-center gap-1.5 text-[#71717A] text-sm hover:text-white transition-colors">
                        <MessageSquare className="w-4 h-4" /> {post.comments}
                      </button>
                      <button className="flex items-center gap-1.5 text-[#71717A] text-sm hover:text-white transition-colors ml-auto">
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </>
            )}

            {activeTab === "Artikel" && (
              <div className="space-y-5">
                {ARTICLES.map((art) => (
                  <div key={art.title} className="bg-[#111111] border border-white/[0.06] rounded-xl overflow-hidden flex flex-col sm:flex-row hover:border-white/[0.12] transition-all cursor-pointer group">
                    <div className="sm:w-48 aspect-video sm:aspect-auto overflow-hidden bg-[#161616] shrink-0">
                      <img src={art.img} alt={art.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    </div>
                    <div className="p-5">
                      <span className={`text-[9px] px-2 py-0.5 rounded border font-bold mb-3 inline-block ${
                        art.tag === "Trend" ? "text-red-400 bg-red-400/10 border-red-400/25" :
                        art.tag === "Review" ? "text-[#10B981] bg-[#10B981]/10 border-[#10B981]/25" :
                        "text-blue-400 bg-blue-400/10 border-blue-400/25"
                      }`}
                        style={{ fontFamily: "'Barlow Condensed', sans-serif", letterSpacing: "0.06em" }}>
                        {art.tag}
                      </span>
                      <h3 className="text-white text-base font-semibold leading-snug mb-3 group-hover:text-[#10B981] transition-colors">
                        {art.title}
                      </h3>
                      <div className="flex items-center gap-3 text-[#52525B] text-xs">
                        <span>{art.author}</span>
                        <span>•</span>
                        <span>{art.date}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {art.reads}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="space-y-5">
            {/* Trending topics */}
            <div className="bg-[#111111] border border-white/[0.06] rounded-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-white/[0.06] flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#10B981]" />
                <span className="text-white font-semibold text-sm">Trending Topik</span>
              </div>
              <div className="divide-y divide-white/[0.04]">
                {[
                  { tag: "#Jordan1Chicago", posts: "4.2K posting" },
                  { tag: "#YeezyZebra", posts: "2.8K posting" },
                  { tag: "#DunkPanda", posts: "3.1K posting" },
                  { tag: "#Supreme2026", posts: "1.9K posting" },
                  { tag: "#OffWhiteNike", posts: "6.7K posting" },
                ].map(({ tag, posts }) => (
                  <button key={tag} className="w-full flex items-center justify-between px-5 py-3 hover:bg-white/[0.02] transition-colors text-left">
                    <div>
                      <p className="text-[#10B981] text-sm font-semibold">{tag}</p>
                      <p className="text-[#52525B] text-xs">{posts}</p>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-[#52525B]" />
                  </button>
                ))}
              </div>
            </div>

            {/* Active users */}
            <div className="bg-[#111111] border border-white/[0.06] rounded-xl overflow-hidden">
              <div className="px-5 py-4 border-b border-white/[0.06] flex items-center gap-2">
                <Users className="w-4 h-4 text-[#10B981]" />
                <span className="text-white font-semibold text-sm">Top Collectors</span>
              </div>
              <div className="divide-y divide-white/[0.04]">
                {[
                  { user: "@kiki_sneakerhead", badge: "Top Seller", img: "https://images.unsplash.com/photo-1574427797991-b086946fa9e7?w=80&h=80&fit=crop&auto=format" },
                  { user: "@arya_hypeboy", badge: "Verified", img: "https://images.unsplash.com/photo-1586231912972-d0970f9ce787?w=80&h=80&fit=crop&auto=format" },
                  { user: "@dian_collector", badge: "5-Star", img: "https://images.unsplash.com/photo-1563879749063-046655493341?w=80&h=80&fit=crop&auto=format" },
                ].map(({ user, badge, img }) => (
                  <div key={user} className="flex items-center gap-3 px-5 py-3">
                    <div className="w-9 h-9 rounded-full overflow-hidden bg-[#1E1E1E] shrink-0">
                      <img src={img} alt={user} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">{user}</p>
                      <p className="text-[#52525B] text-xs">{badge}</p>
                    </div>
                    <button className="text-xs text-[#10B981] border border-[#10B981]/25 px-2.5 py-1 rounded-lg hover:bg-[#10B981]/10 transition-colors"
                      style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, letterSpacing: "0.04em", textTransform: "uppercase" }}>
                      Follow
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
