import {
  ArrowRight,
  BookOpen,
  Clapperboard,
  Clock,
  ExternalLink,
  Film,
  Music2,
  Palette,
  ShieldCheck,
  Sparkles,
  Tv,
} from 'lucide-react';
import { getStoreOpenStatus, STORE_CONFIG } from '../config/store';
import { CATEGORIES } from '../data/products';
import type { CategoryInfo, ProductItem } from '../types';
import { buildWhatsAppAskUrl } from '../utils/format';
import { BrandSocialIcon } from './AppLogo';

interface HomeViewProps {
  products: ProductItem[];
  onOpenCatalog: () => void;
  onSelectCategory: (categoryId: string) => void;
  onOpenHowTo: () => void;
  onOpenLoyca: (sub: 'loyca' | 'stock') => void;
  onOpenTesti: () => void;
  onOpenAdmin: () => void;
}

export function CategoryIcon({
  name,
  className = 'w-5 h-5',
  color,
}: {
  name: CategoryInfo['iconName'];
  className?: string;
  color?: string;
}) {
  const style = color ? { color } : undefined;
  switch (name) {
    case 'book':
      return <BookOpen className={className} style={style} />;
    case 'tv':
      return <Tv className={className} style={style} />;
    case 'clapper':
      return <Clapperboard className={className} style={style} />;
    case 'palette':
      return <Palette className={className} style={style} />;
    case 'music':
      return <Music2 className={className} style={style} />;
    case 'film':
      return <Film className={className} style={style} />;
    default:
      return <Sparkles className={className} style={style} />;
  }
}

export function HomeView({
  products,
  onOpenCatalog,
  onSelectCategory,
  onOpenHowTo,
  onOpenLoyca,
  onOpenTesti,
  onOpenAdmin,
}: HomeViewProps) {
  const openStatus = getStoreOpenStatus();
  return (
    <div className="animate-page-enter space-y-6">
      {/* Header Banner + Mascot Logo + Exact Screenshot Wording */}
      <section className="glow-card rounded-[28px] overflow-hidden">
        <div className="relative aspect-[3/1] sm:aspect-[16/5] w-full bg-gradient-to-r from-[#d8efff] via-[#ffe4f2] to-[#ede2ff]">
          <img
            src={STORE_CONFIG.bannerUrl}
            alt="Header Aleyara's Store"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white/55 via-transparent to-transparent pointer-events-none" />
        </div>

        <div className="relative px-5 pb-6 pt-3 sm:px-7 sm:pb-7">
          {/* Avatar + Store Name row */}
          <div className="flex flex-col sm:flex-row sm:items-end gap-3.5 -mt-12 sm:-mt-14 mb-4">
            <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 bg-gradient-to-tr from-[#93c5fd] via-[#f9a8d4] to-[#fde68a] shadow-lg shrink-0 animate-float">
              <img
                src={STORE_CONFIG.logoUrl}
                alt="Logo Aleyara's Store"
                referrerPolicy="no-referrer"
                className="w-full h-full rounded-full object-cover bg-white"
              />
            </div>
            <div className="sm:pb-1.5 min-w-0">
              <h1 className="font-display glow-title text-2xl sm:text-3xl font-bold tracking-tight text-[#2b2540] leading-tight">
                {STORE_CONFIG.name}
              </h1>
              <p className="text-xs sm:text-sm font-semibold text-[#6b6285]">
                {STORE_CONFIG.tagline}
              </p>
              <p
                className={`mt-1 inline-flex items-center gap-1.5 text-[11.5px] sm:text-xs font-bold ${
                  openStatus.isOpen ? 'text-emerald-700' : 'text-rose-600'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    openStatus.isOpen ? 'bg-emerald-500' : 'bg-rose-400'
                  }`}
                />
                <span>{openStatus.label}</span>
                <span className="text-[#9ca3af]">·</span>
                <Clock className="w-3.5 h-3.5 shrink-0 text-[#6b6285]" />
                <span className="text-[#5a5270] tabular-nums">{openStatus.hours}</span>
              </p>
            </div>
          </div>

          {/* Exact Wording Home */}
          <div className="rounded-2xl bg-gradient-to-r from-[#eff7ff]/90 via-[#fff0f7]/90 to-[#fffbe5]/90 border border-white px-4 py-3.5 mb-4 shadow-sm">
            <p className="text-[13.5px] sm:text-[14.5px] leading-relaxed font-semibold text-[#2b2540] break-words">
              {STORE_CONFIG.headerWordingLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>

          {/* Primary & Quick CTAs */}
          <div className="mt-4 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onOpenCatalog}
              className="glow-btn-primary btn-bounce inline-flex items-center justify-center gap-2 h-12 px-6 rounded-2xl font-display font-semibold text-sm sm:text-[15px] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
            >
              <span>Lihat Katalog</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            {STORE_CONFIG.whatsappAdmins.map((admin) => (
              <a
                key={admin.id}
                href={buildWhatsAppAskUrl(undefined, admin.id)}
                target="_blank"
                rel="noopener noreferrer"
                className="glow-btn-whatsapp btn-bounce inline-flex items-center justify-center gap-2 h-12 px-4 rounded-2xl font-display font-semibold text-sm whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
              >
                <BrandSocialIcon name="whatsapp" className="w-4 h-4 shrink-0" />
                <span>WA {admin.name}</span>
              </a>
            ))}

            <button
              type="button"
              onClick={() => onOpenLoyca('loyca')}
              className="btn-bounce inline-flex items-center justify-center gap-1.5 h-12 px-4 rounded-2xl bg-[#f3eeff] hover:bg-[#e7deff] text-[#4c1d95] font-display font-semibold text-sm border border-purple-200 whitespace-nowrap transition-colors"
            >
              <span aria-hidden="true">🎁</span>
              <span>PL Loyca</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenLoyca('stock')}
              className="btn-bounce inline-flex items-center justify-center gap-1.5 h-12 px-4 rounded-2xl bg-[#e9fff5] hover:bg-[#d6fced] text-[#065f46] font-display font-semibold text-sm border border-emerald-200 whitespace-nowrap transition-colors"
            >
              <span aria-hidden="true">📦</span>
              <span>Info Stok</span>
            </button>

            <button
              type="button"
              onClick={onOpenTesti}
              className="btn-bounce inline-flex items-center justify-center gap-1.5 h-12 px-4 rounded-2xl bg-[#ffeaf4] hover:bg-[#ffdced] text-[#9d174d] font-display font-semibold text-sm border border-pink-200 whitespace-nowrap transition-colors"
            >
              <span aria-hidden="true">💌</span>
              <span>Testimoni Live</span>
            </button>

            <a
              href={STORE_CONFIG.testiUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-bounce inline-flex items-center justify-center gap-2 h-12 px-5 rounded-2xl bg-[#fff4bd] hover:bg-[#ffef9c] text-[#4a3700] font-display font-semibold text-sm border border-[#f5dc78] shadow-sm whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
            >
              <ShieldCheck className="w-4 h-4 shrink-0 text-amber-600" />
              <span>Testi</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-70 shrink-0" />
            </a>

            <button
              type="button"
              onClick={onOpenAdmin}
              className="btn-bounce inline-flex items-center justify-center gap-1.5 h-12 px-4 rounded-2xl bg-white hover:bg-purple-50 text-[#4c1d95] font-display font-semibold text-sm border border-purple-200 whitespace-nowrap transition-colors"
            >
              <span aria-hidden="true">🔐</span>
              <span>Admin</span>
            </button>
          </div>

          {/* 3 Official X / Twitter Accounts (No Instagram) */}
          <div className="mt-5 pt-4 border-t border-purple-200/50">
            <p className="text-xs font-bold text-[#6c6384] mb-2.5">
              Akun X / Twitter Resmi Aleyara
            </p>
            <div className="flex flex-wrap gap-2">
              {STORE_CONFIG.xAccounts.map((acc) => (
                <a
                  key={acc.handle}
                  href={acc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-bounce inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-white/95 hover:bg-[#eef4ff] text-[#2b2540] text-xs sm:text-sm font-bold border border-purple-200/70 shadow-sm whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500"
                >
                  <BrandSocialIcon name="x" className="w-3.5 h-3.5 shrink-0" />
                  <span>{acc.handle}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Marquee Ribbon */}
      <div
        className="marquee-wrapper glow-card rounded-2xl overflow-hidden py-2.5"
        aria-label="Info toko"
      >
        <div className="animate-marquee flex items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center gap-8 pr-8 shrink-0">
              {STORE_CONFIG.marqueeItems.map((text, idx) => (
                <span
                  key={`${dup}-${idx}`}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#4b3f6b] whitespace-nowrap"
                >
                  <span aria-hidden="true" className="text-pink-400">
                    ✦
                  </span>
                  {text}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Store Highlights (clean 3-column row, no card-in-card clutter) */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {STORE_CONFIG.highlights.map((item) => (
          <div
            key={item.title}
            className="glow-card rounded-2xl px-4 py-4 flex flex-col gap-1"
          >
            <h2 className="font-display text-base font-bold text-[#2b2540]">
              {item.title}
            </h2>
            <p className="text-xs sm:text-[13px] leading-relaxed text-[#5a5270]">
              {item.desc}
            </p>
          </div>
        ))}
      </section>

      {/* Quick Category Shortcuts */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2 px-1">
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#2b2540]">
            Pilih Kategori Cepat
          </h2>
          <button
            type="button"
            onClick={onOpenHowTo}
            className="text-xs sm:text-sm font-bold text-[#6d28d9] hover:text-[#5b21b6] underline underline-offset-4 decoration-purple-300 whitespace-nowrap"
          >
            Cara Order →
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {CATEGORIES.map((cat) => {
            const count = products.filter((p) => p.categoryId === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                style={{
                  background: cat.pastelBg,
                  borderColor: cat.pastelBorder,
                  boxShadow: `0 8px 22px -12px ${cat.pastelGlow}`,
                }}
                className="btn-bounce glow-card-hover text-left rounded-2xl border p-3.5 flex flex-col justify-between min-h-[104px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="w-9 h-9 rounded-xl bg-white/85 flex items-center justify-center shadow-sm text-lg">
                    <span aria-hidden="true">{cat.emoji}</span>
                  </div>
                  <span className="tabular-nums text-[11px] font-bold text-[#6b6285]">
                    {count} app
                  </span>
                </div>
                <div className="mt-2.5">
                  <div className="font-display text-sm font-bold text-[#2b2540] leading-tight">
                    {cat.emoji} {cat.name}
                  </div>
                  <div className="text-[11px] text-[#5a5270] mt-0.5 line-clamp-1">
                    {cat.shortDesc}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
