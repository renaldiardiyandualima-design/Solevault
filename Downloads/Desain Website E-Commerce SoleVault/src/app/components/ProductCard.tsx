import { useState } from "react";
import { Link } from "react-router";
import { Heart, Shield, TrendingUp, TrendingDown, Star } from "lucide-react";
import { formatPrice } from "../data/mockData";

interface Product {
  id: string;
  name: string;
  brand: string;
  colorway: string;
  price: number;
  originalPrice: number;
  image: string;
  condition: string;
  size: string;
  verified: boolean;
  wishlist: number;
  sellerRating: number;
  badge: string | null;
  priceChange: number;
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false);
  const premium = ((product.price - product.originalPrice) / product.originalPrice) * 100;
  const isUp = product.priceChange >= 0;

  return (
    <Link to={`/product/${product.id}`} className="group block">
      <div className="bg-[#111111] border border-white/[0.06] rounded-xl overflow-hidden hover:border-white/[0.14] transition-all duration-300 hover:shadow-[0_0_30px_rgba(16,185,129,0.06)]">
        {/* Image */}
        <div className="relative aspect-square bg-[#161616] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Badge */}
          {product.badge && (
            <div className="absolute top-3 left-3">
              <span className={`text-[10px] font-bold px-2 py-1 rounded tracking-widest ${
                product.badge === "GRAIL" ? "bg-purple-500/90 text-white" :
                product.badge === "RARE" ? "bg-amber-500/90 text-[#080808]" :
                product.badge === "HOT" ? "bg-red-500/90 text-white" :
                product.badge === "TRENDING" ? "bg-[#10B981]/90 text-[#080808]" :
                "bg-white/90 text-[#080808]"
              }`}
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                {product.badge}
              </span>
            </div>
          )}

          {/* Wishlist */}
          <button
            onClick={(e) => { e.preventDefault(); setWishlisted(!wishlisted); }}
            className={`absolute top-3 right-3 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 ${
              wishlisted
                ? "bg-red-500 text-white"
                : "bg-black/50 text-white/70 hover:bg-black/70 hover:text-white opacity-0 group-hover:opacity-100"
            }`}
          >
            <Heart className="w-3.5 h-3.5" fill={wishlisted ? "currentColor" : "none"} />
          </button>

          {/* Verified badge */}
          {product.verified && (
            <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-[#10B981]/20 backdrop-blur-sm border border-[#10B981]/30 rounded-md px-2 py-1">
              <Shield className="w-3 h-3 text-[#10B981]" strokeWidth={2.5} />
              <span className="text-[10px] text-[#10B981] font-semibold tracking-wider">VERIFIED</span>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-4">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] text-[#52525B] uppercase tracking-widest"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}>
              {product.brand}
            </span>
            <div className="flex items-center gap-0.5">
              <Star className="w-3 h-3 text-amber-400" fill="currentColor" />
              <span className="text-[11px] text-[#71717A]">{product.sellerRating}</span>
            </div>
          </div>

          <h3 className="text-white text-sm leading-snug mb-0.5 line-clamp-1" style={{ fontWeight: 500 }}>
            {product.name}
          </h3>
          <p className="text-[#52525B] text-xs mb-3 line-clamp-1">{product.colorway} • {product.size} • {product.condition}</p>

          <div className="flex items-end justify-between">
            <div>
              <div className="text-[#10B981] text-base" style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, letterSpacing: "0.02em" }}>
                {formatPrice(product.price)}
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[#52525B] text-xs line-through">{formatPrice(product.originalPrice)}</span>
                <span className={`text-[10px] font-semibold ${isUp ? "text-[#10B981]" : "text-red-400"}`}>
                  {isUp ? "+" : ""}{product.priceChange}%
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-[#52525B]">
              {isUp ? <TrendingUp className="w-3.5 h-3.5 text-[#10B981]" /> : <TrendingDown className="w-3.5 h-3.5 text-red-400" />}
              <Heart className="w-3 h-3" />
              <span className="text-[11px]">{product.wishlist.toLocaleString("id-ID")}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
