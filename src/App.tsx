import { Component, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  where,
} from 'firebase/firestore';
import { AdminView } from './components/AdminView';
import { BottomNav } from './components/BottomNav';
import { CartView } from './components/CartView';
import { CatalogView } from './components/CatalogView';
import { FloatingDecor } from './components/FloatingDecor';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HomeView } from './components/HomeView';
import { HowToOrderView } from './components/HowToOrderView';
import { LoycaStockView } from './components/LoycaStockView';
import { ProductModal } from './components/ProductModal';
import { TestimoniView } from './components/TestimoniView';
import { STORE_CONFIG } from './config/store';
import { PRODUCTS as DEFAULT_PRODUCTS } from './data/products';
import {
  auth,
  db,
  isBootstrappedAdmin,
  logFirestoreError,
  OperationType,
  testConnection,
} from './lib/firebase';
import type { CartItem, ProductAddon, ProductItem, ProductPlan, TabKey } from './types';
import {
  getCartCount,
  loadCartFromStorage,
  saveCartToStorage,
} from './utils/format';
import { mergeCatalogProducts } from './utils/productSync';

class AppErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message || 'Terjadi kendala.' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-dvh flex items-center justify-center p-6">
          <div className="glow-card rounded-3xl p-6 max-w-md text-center space-y-3">
            <h1 className="font-display text-xl font-bold text-[#2b2540]">
              Ups, ada kendala sementara
            </h1>
            <p className="text-sm text-[#5a5270]">
              Silakan muat ulang halaman ya. Kalau masih muncul, coba hubungi admin via WhatsApp.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="glow-btn-primary btn-bounce h-11 px-5 rounded-2xl font-display text-sm font-semibold"
            >
              Muat Ulang
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [loycaSection, setLoycaSection] = useState<'loyca' | 'stock'>('loyca');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(
    null
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const [cart, setCart] = useState<CartItem[]>(() => loadCartFromStorage());
  const [cartWiggle, setCartWiggle] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Firebase Auth state
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  // Real-time Pricelist products from Firestore
  const [cloudProducts, setCloudProducts] = useState<ProductItem[]>([]);

  useEffect(() => {
    void testConnection();
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (isBootstrappedAdmin(nextUser)) {
        setIsAdmin(true);
      } else if (nextUser) {
        try {
          const snap = await getDoc(doc(db, 'admins', nextUser.uid));
          setIsAdmin(snap.exists());
        } catch {
          setIsAdmin(false);
        }
      } else {
        setIsAdmin(false);
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!authReady) return;
    const colPath = 'products';
    const q = query(
      collection(db, colPath),
      where('active', 'in', [true, false]),
      limit(150)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list: ProductItem[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            slug: String(data.slug ?? d.id),
            name: String(data.name ?? ''),
            categoryId: String(data.categoryId ?? 'other'),
            brandColor: String(data.brandColor ?? '#7C3AED'),
            textColor: data.textColor ? String(data.textColor) : undefined,
            initials: String(data.initials ?? 'AP'),
            simpleIconKey: data.simpleIconKey ? String(data.simpleIconKey) : undefined,
            plans: Array.isArray(data.plans) ? (data.plans as ProductPlan[]) : [],
            addons: Array.isArray(data.addons) ? (data.addons as ProductAddon[]) : [],
            notes: Array.isArray(data.notes) ? data.notes.map(String) : [],
            sortOrder: Number(data.sortOrder ?? 999),
            active: data.active !== false,
          };
        });
        list.sort((a, b) => (a.sortOrder ?? 999) - (b.sortOrder ?? 999) || a.name.localeCompare(b.name));
        setCloudProducts(list);
      },
      (error) => {
        logFirestoreError(error, OperationType.LIST, colPath);
      }
    );

    return unsubscribe;
  }, [authReady]);

  const { allMerged, publicMerged, cloudIdSet } = useMemo(
    () => mergeCatalogProducts(DEFAULT_PRODUCTS, cloudProducts),
    [cloudProducts]
  );

  // Keep open ProductModal synced immediately when Firestore updates
  const liveActiveProduct = useMemo(() => {
    if (!activeProduct) return null;
    return allMerged.find((p) => p.id === activeProduct.id) ?? activeProduct;
  }, [activeProduct, allMerged]);

  useEffect(() => {
    saveCartToStorage(cart);
  }, [cart]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 2400);
  }, []);

  const triggerCartWiggle = useCallback(() => {
    setCartWiggle(false);
    window.requestAnimationFrame(() => {
      setCartWiggle(true);
      window.setTimeout(() => setCartWiggle(false), 660);
    });
  }, []);

  const handleSelectTab = (tab: TabKey) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCategoryFromHome = (categoryId: string) => {
    setSearchQuery('');
    setSelectedCategoryId(categoryId);
    setActiveTab('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLoycaSection = (sub: 'loyca' | 'stock') => {
    setLoycaSection(sub);
    setActiveTab('loyca');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = ({
    product,
    planName,
    duration,
    unitPrice,
    addons,
    quantity,
  }: {
    product: ProductItem;
    planName: string;
    duration: string;
    unitPrice: number;
    addons: ProductAddon[];
    quantity: number;
  }) => {
    const addonKey = addons
      .map((a) => a.id)
      .sort()
      .join('+');
    const cartKey = `${product.id}__${planName}__${duration}__${unitPrice}__${addonKey}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartKey === cartKey);
      if (existing) {
        return prev.map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          cartKey,
          productId: product.id,
          productSlug: product.slug,
          productName: product.name,
          brandColor: product.brandColor,
          textColor: product.textColor,
          initials: product.initials,
          simpleIconKey: product.simpleIconKey,
          planName,
          duration,
          unitPrice,
          addons: addons.map((a) => ({ name: a.name, price: a.price })),
          quantity,
        },
      ];
    });

    triggerCartWiggle();
    showToast(`${product.name} masuk keranjang!`);
  };

  const handleUpdateQty = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
    showToast('Item dihapus dari keranjang');
  };

  const handleClearCart = () => {
    setCart([]);
    showToast('Keranjang sudah dikosongkan');
  };

  const cartCount = getCartCount(cart);

  return (
    <AppErrorBoundary>
      <div className="relative min-h-dvh flex flex-col">
        <FloatingDecor />

        {/* Main Content Container */}
        <main className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-4 sm:pt-6 pb-32 md:pb-36">
          {activeTab === 'home' && (
            <HomeView
              products={publicMerged}
              onOpenCatalog={() => {
                setSelectedCategoryId(null);
                setSearchQuery('');
                handleSelectTab('catalog');
              }}
              onSelectCategory={handleOpenCategoryFromHome}
              onOpenHowTo={() => handleSelectTab('howto')}
              onOpenLoyca={handleOpenLoycaSection}
              onOpenTesti={() => handleSelectTab('testi')}
              onOpenAdmin={() => handleSelectTab('admin')}
            />
          )}

          {activeTab === 'catalog' && (
            <CatalogView
              products={publicMerged}
              selectedCategoryId={selectedCategoryId}
              searchQuery={searchQuery}
              onSelectCategory={setSelectedCategoryId}
              onSearchChange={setSearchQuery}
              onSelectProduct={setActiveProduct}
              onBackHome={() => handleSelectTab('home')}
            />
          )}

          {activeTab === 'loyca' && (
            <LoycaStockView
              user={user}
              authReady={authReady}
              isAdmin={isAdmin}
              initialSection={loycaSection}
              onOpenAdminLogin={() => handleSelectTab('admin')}
              onNotify={showToast}
            />
          )}

          {activeTab === 'testi' && (
            <TestimoniView
              user={user}
              authReady={authReady}
              isAdmin={isAdmin}
              onNotify={showToast}
            />
          )}

          {activeTab === 'cart' && (
            <CartView
              items={cart}
              onUpdateQty={handleUpdateQty}
              onRemoveItem={handleRemoveItem}
              onClearCart={handleClearCart}
              onOpenCatalog={() => handleSelectTab('catalog')}
              onNotify={showToast}
            />
          )}

          {activeTab === 'howto' && (
            <HowToOrderView
              onOpenCatalog={() => handleSelectTab('catalog')}
              onOpenCart={() => handleSelectTab('cart')}
            />
          )}

          {activeTab === 'admin' && (
            <AdminView
              user={user}
              isAdmin={isAdmin}
              allProducts={allMerged}
              cloudIdSet={cloudIdSet}
              onOpenLoyca={handleOpenLoycaSection}
              onOpenTesti={() => handleSelectTab('testi')}
              onNotify={showToast}
            />
          )}

          {/* Quiet Store Footer */}
          <footer className="mt-8 pb-2 text-center text-xs font-semibold text-[#6b6285] space-x-3">
            <button
              type="button"
              onClick={() => handleSelectTab('howto')}
              className="underline decoration-purple-300 underline-offset-4 hover:text-[#4c1d95]"
            >
              Info & TNC
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab('testi')}
              className="underline decoration-purple-300 underline-offset-4 hover:text-[#4c1d95]"
            >
              Testimoni Live
            </button>
            <button
              type="button"
              onClick={() => handleSelectTab('admin')}
              className="underline decoration-purple-300 underline-offset-4 hover:text-[#4c1d95]"
            >
              Panel Admin
            </button>
            <span className="block mt-1.5">
              © {new Date().getFullYear()} {STORE_CONFIG.name} · Semua tautan luar dibuka di tab baru
            </span>
          </footer>
        </main>

        {/* Product Selector Popup (+ Inline Admin Edit Harga!) */}
        <ProductModal
          product={liveActiveProduct}
          isAdmin={isAdmin}
          existsInCloud={liveActiveProduct ? cloudIdSet.has(liveActiveProduct.id) : false}
          onClose={() => setActiveProduct(null)}
          onNotify={showToast}
          onAddToCart={handleAddToCart}
        />

        {/* Toast Feedback */}
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="animate-toast fixed left-1/2 bottom-24 z-50 px-4 py-2.5 rounded-2xl bg-[#2b2540]/92 text-white text-xs sm:text-sm font-bold shadow-lg whitespace-nowrap pointer-events-none"
          >
            {toast}
          </div>
        )}

        {/* Floating WhatsApp Ask Admin Button */}
        <FloatingWhatsApp />

        {/* Fixed Bottom Navigation */}
        <BottomNav
          activeTab={activeTab}
          cartCount={cartCount}
          cartWiggle={cartWiggle}
          onSelectTab={handleSelectTab}
        />
      </div>
    </AppErrorBoundary>
  );
}
