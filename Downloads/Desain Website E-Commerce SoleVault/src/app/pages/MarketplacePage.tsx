import { useState } from "react";
import { SlidersHorizontal, ChevronDown, Search, X, Grid3X3, LayoutList } from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { PRODUCTS, BRANDS, CATEGORIES } from "../data/mockData";

const SIZES = ["US 6", "US 7", "US 8", "US 8.5", "US 9", "US 9.5", "US 10", "US 10.5", "US 11", "US 12"];
const CONDITIONS = ["DS (Deadstock)", "VNDS (Very Near DS)", "Bekas Baik"];
const SORT_OPTIONS = ["Relevansi", "Harga Terendah", "Harga Tertinggi", "Terbaru", "Terlaris", "Kenaikan Tertinggi"];

export function MarketplacePage() {
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("Relevansi");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filterOpen, setFilterOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 20000000]);

  const toggleBrand = (id: string) =>
    setSelectedBrands((prev) => prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]);

  const toggleSize = (s: string) =>
    setSelectedSizes((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);

  const activeFilters = selectedBrands.length + selectedSizes.length + selectedConditions.length;

  return (
    <div className="min-h-screen bg-[#080808] pt-16">
      {/* Header */}
      <div className="border-b border-white/[0.06] bg-[#0A0A0A]">
        <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h1 className="text-white"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "32px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "-0.01em" }}>
                Marketplace
              </h1>
              <p className="text-[#71717A] text-sm mt-0.5">22,543 produk tersedia</p>
            </div>
            {/* Search bar */}
            <div className="flex items-center gap-2 w-full md:w-96">
              <div className="flex-1 flex items-center gap-2 bg-[#111111] border border-white/[0.08] rounded-xl px-3 py-2.5">
                <Search className="w-4 h-4 text-[#52525B] shrink-0" />
                <input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari brand, model, SKU..."
                  className="w-full bg-transparent text-sm text-white placeholder-[#52525B] outline-none"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery("")} className="text-[#52525B] hover:text-white">
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Category tabs */}
          <div className="flex items-center gap-2 mt-5 overflow-x-auto pb-1">
            {["Semua", "Sneakers", "Streetwear", "Accessories", "Collectibles", "Vintage", "Pre-Order"].map((cat) => (
              <button key={cat}
                className={`shrink-0 h-8 px-4 rounded-full text-xs transition-colors ${
                  cat === "Semua"
                    ? "bg-[#10B981] text-[#080808] font-semibold"
                    : "bg-white/[0.05] text-[#A1A1AA] hover:bg-white/[0.08] hover:text-white"
                }`}
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: cat === "Semua" ? 700 : 500, letterSpacing: "0.04em", textTransform: "uppercase" }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-6">
        <div className="flex gap-6">
          {/* Sidebar filters */}
          <aside className={`shrink-0 w-60 ${filterOpen ? "block" : "hidden"} lg:block`}>
            <div className="sticky top-24 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-white text-sm font-semibold">Filter</span>
                {activeFilters > 0 && (
                  <button
                    onClick={() => { setSelectedBrands([]); setSelectedSizes([]); setSelectedConditions([]); }}
                    className="text-[#10B981] text-xs hover:underline"
                  >
                    Reset ({activeFilters})
                  </button>
                )}
              </div>

              {/* Brands */}
              <div>
                <h3 className="text-[#71717A] text-[10px] uppercase tracking-widest mb-3"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                  Brand
                </h3>
                <div className="space-y-2">
                  {BRANDS.map((brand) => (
                    <label key={brand.id} className="flex items-center gap-2.5 cursor-pointer group">
                      <div
                        onClick={() => toggleBrand(brand.id)}
                        className={`w-4 h-4 rounded border transition-colors flex items-center justify-center ${
                          selectedBrands.includes(brand.id)
                            ? "bg-[#10B981] border-[#10B981]"
                            : "border-white/[0.2] group-hover:border-white/[0.4]"
                        }`}
                      >
                        {selectedBrands.includes(brand.id) && (
                          <svg className="w-2.5 h-2.5 text-[#080808]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className="text-sm text-[#A1A1AA] group-hover:text-white transition-colors flex-1">{brand.label}</span>
                      <span className="text-[#52525B] text-xs">{brand.count.toLocaleString("id-ID")}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price range */}
              <div>
                <h3 className="text-[#71717A] text-[10px] uppercase tracking-widest mb-3"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                  Rentang Harga
                </h3>
                <div className="flex items-center gap-2 mb-2">
                  <input
                    type="number"
                    value={priceRange[0]}
                    onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                    className="w-full bg-[#111111] border border-white/[0.08] rounded-lg px-2.5 py-1.5 text-xs text-white outline-none"
                    placeholder="Min"
                  />
                  <span className="text-[#52525B] text-xs shrink-0">–</span>
                  <input
                    type="number"
                    value={priceRange[1]}
                    onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                    className="w-full bg-[#111111] border border-white/[0.08] rounded-lg px-2.5 py-1.5 text-xs text-white outline-none"
                    placeholder="Max"
                  />
                </div>
              </div>

              {/* Sizes */}
              <div>
                <h3 className="text-[#71717A] text-[10px] uppercase tracking-widest mb-3"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                  Ukuran
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      onClick={() => toggleSize(s)}
                      className={`h-7 px-2.5 rounded border text-xs transition-colors ${
                        selectedSizes.includes(s)
                          ? "bg-[#10B981]/15 border-[#10B981]/40 text-[#10B981]"
                          : "border-white/[0.1] text-[#71717A] hover:border-white/[0.2] hover:text-white"
                      }`}
                    >
                      {s.replace("US ", "")}
                    </button>
                  ))}
                </div>
              </div>

              {/* Condition */}
              <div>
                <h3 className="text-[#71717A] text-[10px] uppercase tracking-widest mb-3"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
                  Kondisi
                </h3>
                <div className="space-y-2">
                  {CONDITIONS.map((cond) => (
                    <label key={cond} className="flex items-center gap-2.5 cursor-pointer group">
                      <div
                        onClick={() => setSelectedConditions((prev) =>
                          prev.includes(cond) ? prev.filter((c) => c !== cond) : [...prev, cond]
                        )}
                        className={`w-4 h-4 rounded border transition-colors flex items-center justify-center ${
                          selectedConditions.includes(cond)
                            ? "bg-[#10B981] border-[#10B981]"
                            : "border-white/[0.2] group-hover:border-white/[0.4]"
                        }`}
                      >
                        {selectedConditions.includes(cond) && (
                          <svg className="w-2.5 h-2.5 text-[#080808]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                      <span className="text-sm text-[#A1A1AA] group-hover:text-white transition-colors">{cond}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Product grid */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setFilterOpen(!filterOpen)}
                  className="lg:hidden flex items-center gap-1.5 h-9 px-3 rounded-lg bg-[#111111] border border-white/[0.08] text-[#A1A1AA] text-sm hover:text-white transition-colors"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filter {activeFilters > 0 && `(${activeFilters})`}
                </button>
                <span className="text-[#71717A] text-sm">{PRODUCTS.length} produk ditemukan</span>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="h-9 pl-3 pr-7 bg-[#111111] border border-white/[0.08] rounded-lg text-sm text-white outline-none appearance-none cursor-pointer"
                >
                  {SORT_OPTIONS.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                </select>
                <div className="flex items-center bg-[#111111] border border-white/[0.08] rounded-lg overflow-hidden">
                  {([["grid", Grid3X3], ["list", LayoutList]] as const).map(([mode, Icon]) => (
                    <button key={mode} onClick={() => setViewMode(mode)}
                      className={`w-9 h-9 flex items-center justify-center transition-colors ${
                        viewMode === mode ? "bg-[#10B981]/15 text-[#10B981]" : "text-[#71717A] hover:text-white"
                      }`}>
                      <Icon className="w-4 h-4" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className={`grid gap-4 ${viewMode === "grid" ? "grid-cols-2 md:grid-cols-3 xl:grid-cols-4" : "grid-cols-1"}`}>
              {PRODUCTS.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>

            {/* Load more */}
            <div className="mt-10 text-center">
              <button className="h-11 px-8 rounded-xl bg-white/[0.05] border border-white/[0.08] text-[#A1A1AA] text-sm hover:bg-white/[0.08] hover:text-white transition-colors"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                Muat Lebih Banyak
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
