import { Gift, Home, Info, ShoppingBag, Store } from 'lucide-react';
import type { TabKey } from '../types';

interface BottomNavProps {
  activeTab: TabKey;
  cartCount: number;
  cartWiggle: boolean;
  onSelectTab: (tab: TabKey) => void;
}

const NAV_ITEMS: { key: TabKey; label: string; icon: typeof Home }[] = [
  { key: 'home', label: 'Home', icon: Home },
  { key: 'catalog', label: 'Katalog', icon: Store },
  { key: 'loyca', label: 'Stok & PL', icon: Gift },
  { key: 'howto', label: 'Info', icon: Info },
  { key: 'cart', label: 'Keranjang', icon: ShoppingBag },
];

export function BottomNav({
  activeTab,
  cartCount,
  cartWiggle,
  onSelectTab,
}: BottomNavProps) {
  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed bottom-0 left-0 right-0 z-40 px-2 pb-safe md:pb-4 pointer-events-none"
    >
      <div className="pointer-events-auto mx-auto max-w-md md:max-w-xl rounded-t-3xl md:rounded-3xl bg-white/92 backdrop-blur-xl border border-white/90 shadow-[0_-6px_26px_-8px_rgba(139,121,196,0.28)] md:shadow-[0_12px_34px_-8px_rgba(139,121,196,0.34)]">
        <div className="grid grid-cols-5 gap-0.5 p-1.5">
          {NAV_ITEMS.map(({ key, label, icon: Icon }) => {
            const isActive = activeTab === key;
            const isCart = key === 'cart';

            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectTab(key)}
                aria-current={isActive ? 'page' : undefined}
                className={`btn-bounce relative flex flex-col items-center justify-center min-h-[52px] rounded-2xl px-0.5 py-1.5 text-[10px] sm:text-[11px] font-semibold tracking-tight whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500 ${
                  isActive
                    ? 'glow-tab-active text-[#2b2540]'
                    : 'text-[#6c6384] hover:bg-purple-50/70'
                }`}
              >
                <span
                  className={`relative flex items-center justify-center ${
                    isCart && cartWiggle ? 'animate-cart-wiggle' : ''
                  }`}
                >
                  <Icon
                    className={`w-[20px] h-[20px] ${
                      isActive ? 'text-[#7c3aed]' : 'text-[#7a7192]'
                    }`}
                    strokeWidth={isActive ? 2.4 : 2}
                  />
                  {isCart && cartCount > 0 && (
                    <span
                      key={cartCount}
                      className="tabular-nums absolute -top-1.5 -right-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-gradient-to-r from-[#f472b6] to-[#a855f7] text-white text-[10px] font-bold flex items-center justify-center shadow-sm ring-2 ring-white"
                    >
                      {cartCount > 99 ? '99+' : cartCount}
                    </span>
                  )}
                </span>
                <span className="mt-1 leading-none">{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
