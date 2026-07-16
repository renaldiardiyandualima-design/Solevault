import { Link } from "react-router";
import { Shield, Instagram, Twitter, Youtube, MessageCircle } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-white/[0.06] mt-24">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded bg-[#10B981] flex items-center justify-center">
                <Shield className="w-4 h-4 text-[#080808]" strokeWidth={2.5} />
              </div>
              <span
                className="text-white tracking-[0.12em] uppercase"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "20px", fontWeight: 800 }}
              >
                SOLEVAULT
              </span>
            </div>
            <p className="text-[#71717A] text-sm leading-relaxed max-w-xs mb-6">
              Marketplace sneaker dan streetwear premium Indonesia. Setiap produk terverifikasi keasliannya oleh tim ahli kami.
            </p>
            <div className="flex items-center gap-3">
              {[Instagram, Twitter, Youtube, MessageCircle].map((Icon, i) => (
                <button key={i} className="w-9 h-9 rounded-lg bg-white/[0.05] hover:bg-[#10B981]/20 flex items-center justify-center text-[#71717A] hover:text-[#10B981] transition-colors">
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          {[
            {
              title: "Marketplace",
              links: ["Sneakers", "Streetwear", "Accessories", "Collectibles", "Pre-Order", "Auction"],
            },
            {
              title: "Seller",
              links: ["Daftar Seller", "Seller Dashboard", "Panduan Jual", "Legit Check", "Payout Info"],
            },
            {
              title: "Support",
              links: ["Cara Beli", "Autentikasi", "Return & Refund", "Customer Support", "Blog", "Community"],
            },
          ].map((col) => (
            <div key={col.title}>
              <h4
                className="text-white text-sm uppercase tracking-widest mb-4"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700 }}
              >
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link to="#" className="text-[#71717A] text-sm hover:text-white transition-colors">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#52525B] text-xs">
            © 2026 SOLEVAULT. All rights reserved. Platform resmi marketplace sneaker premium Indonesia.
          </p>
          <div className="flex items-center gap-4">
            {["Kebijakan Privasi", "Syarat & Ketentuan", "Cookie Policy"].map((t) => (
              <Link key={t} to="#" className="text-[#52525B] text-xs hover:text-white transition-colors">
                {t}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
