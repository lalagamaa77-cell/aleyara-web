import { useMemo } from 'react';
import { ArrowLeft, ChevronRight, Search, X } from 'lucide-react';
import {
  CATEGORIES,
  getCategoryById,
  getStartingPrice,
} from '../data/products';
import type { ProductItem } from '../types';
import { formatRupiah } from '../utils/format';
import { AppLogo } from './AppLogo';

interface CatalogViewProps {
  products: ProductItem[];
  selectedCategoryId: string | null;
  searchQuery: string;
  onSelectCategory: (categoryId: string | null) => void;
  onSearchChange: (q: string) => void;
  onSelectProduct: (product: ProductItem) => void;
  onBackHome: () => void;
}

export function CatalogView({
  products,
  selectedCategoryId,
  searchQuery,
  onSelectCategory,
  onSearchChange,
  onSelectProduct,
  onBackHome,
}: CatalogViewProps) {
  const activeCategory = selectedCategoryId
    ? getCategoryById(selectedCategoryId)
    : undefined;

  const trimmedQuery = searchQuery.trim().toLowerCase();
  const isSearching = trimmedQuery.length > 0;

  const displayedProducts = useMemo(() => {
    if (isSearching) {
      return products.filter((p) => {
        const catName = getCategoryById(p.categoryId)?.name.toLowerCase() ?? '';
        const planText = p.plans.map((pl) => pl.name.toLowerCase()).join(' ');
        return (
          p.name.toLowerCase().includes(trimmedQuery) ||
          catName.includes(trimmedQuery) ||
          planText.includes(trimmedQuery)
        );
      });
    }
    if (selectedCategoryId) {
      return products.filter((p) => p.categoryId === selectedCategoryId);
    }
    return [];
  }, [isSearching, products, selectedCategoryId, trimmedQuery]);

  const handleBack = () => {
    if (isSearching) {
      onSearchChange('');
      return;
    }
    if (selectedCategoryId) {
      onSelectCategory(null);
      return;
    }
    onBackHome();
  };

  return (
    <div className="animate-page-enter space-y-5">
      {/* Top Bar with Back Button + Title */}
      <div className="glow-card rounded-[24px] p-4 space-y-3.5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleBack}
            aria-label="Kembali"
            className="btn-bounce inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-[#f3eeff] hover:bg-[#e8deff] text-[#2b2540] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="min-w-0 flex-1">
            <h1 className="font-display glow-title text-xl sm:text-2xl font-bold text-[#2b2540] leading-tight truncate">
              {isSearching
                ? '🔎 Hasil Pencarian'
                : activeCategory
                  ? `${activeCategory.emoji} ${activeCategory.name}`
                  : '🛍️ Katalog Aplikasi'}
            </h1>
            <p className="text-xs font-semibold text-[#6c6384] truncate">
              {isSearching
                ? `Ditemukan ${displayedProducts.length} aplikasi untuk “${searchQuery.trim()}”`
                : activeCategory
                  ? `${displayedProducts.length} aplikasi · klik aplikasi untuk pilih paket`
                  : '7 kategori · klik kategori untuk melihat daftar harga'}
            </p>
          </div>
        </div>

        {/* Live Search Bar */}
        <div className="relative">
          <Search
            aria-hidden="true"
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#877ca3] pointer-events-none"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari aplikasi (Netflix, Canva, ChatGPT, Spotify...)"
            aria-label="Cari aplikasi"
            className="w-full h-12 pl-11 pr-10 rounded-2xl bg-white/95 border border-purple-200/80 text-sm font-semibold text-[#2b2540] placeholder:text-[#8f85a8] shadow-inner focus:outline-none focus:ring-2 focus:ring-purple-300"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Hapus pencarian"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-purple-100 text-[#4b3f6b] flex items-center justify-center hover:bg-purple-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Level 1: 7 Category Cards */}
      {!isSearching && !selectedCategoryId && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {CATEGORIES.map((cat) => {
            const apps = products.filter((p) => p.categoryId === cat.id);
            const lowest =
              apps.length > 0
                ? Math.min(...apps.map((a) => getStartingPrice(a)))
                : 0;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                style={{
                  background: cat.pastelBg,
                  borderColor: cat.pastelBorder,
                  boxShadow: `0 10px 26px -12px ${cat.pastelGlow}`,
                }}
                className="btn-bounce glow-card-hover group rounded-[24px] border p-4 text-left flex items-center gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
              >
                <div className="w-13 h-13 rounded-2xl bg-white/90 shadow-sm flex items-center justify-center shrink-0 text-2xl">
                  <span aria-hidden="true">{cat.emoji}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-base font-bold text-[#2b2540] leading-tight">
                    {cat.emoji} {cat.name}
                  </h2>
                  <p className="text-xs text-[#5a5270] mt-0.5 line-clamp-1">
                    {cat.shortDesc}
                  </p>
                  <p className="tabular-nums text-[11px] font-bold text-[#6d28d9] mt-1">
                    {apps.length} aplikasi · mulai {formatRupiah(lowest)}
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-[#7a7192] shrink-0 transition-transform group-hover:translate-x-0.5" />
              </button>
            );
          })}
        </div>
      )}

      {/* Level 2: App Grid inside Category or Search Results */}
      {(isSearching || selectedCategoryId) && (
        <>
          {displayedProducts.length === 0 ? (
            <div className="glow-card rounded-[24px] p-8 text-center space-y-2.5">
              <p className="font-display text-lg font-bold text-[#2b2540]">
                Aplikasinya belum ketemu nih
              </p>
              <p className="text-sm text-[#5a5270]">
                Coba kata kunci lain atau tanyakan langsung ke admin WhatsApp ya!
              </p>
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="glow-btn-primary btn-bounce mt-2 inline-flex items-center justify-center h-11 px-5 rounded-2xl font-display text-sm font-semibold"
              >
                Reset Pencarian
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {displayedProducts.map((product) => {
                const startPrice = getStartingPrice(product);
                const category = getCategoryById(product.categoryId);
                return (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="glow-card glow-card-hover btn-bounce rounded-[22px] p-3.5 text-left flex flex-col justify-between min-h-[144px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <AppLogo
                        slug={product.slug}
                        name={product.name}
                        brandColor={product.brandColor}
                        textColor={product.textColor}
                        initials={product.initials}
                        simpleIconKey={product.simpleIconKey}
                        size="md"
                      />
                      <span className="text-[10px] font-bold text-[#7c7296] text-right leading-tight">
                        {product.plans.length} tipe
                      </span>
                    </div>

                    <div className="mt-3">
                      <h2 className="font-display text-[13.5px] sm:text-sm font-bold text-[#2b2540] leading-snug">
                        {product.name}
                      </h2>
                      {isSearching && category && (
                        <p className="text-[11px] text-[#7c7296] truncate">
                          {category.name}
                        </p>
                      )}
                      <p className="tabular-nums text-xs font-bold text-[#6d28d9] mt-1">
                        Mulai {formatRupiah(startPrice)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </>
      )}
    </div>
  );
}
