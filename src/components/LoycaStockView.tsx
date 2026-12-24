import { useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import {
  Gift,
  LogIn,
  LogOut,
  PackageCheck,
  Pencil,
  Plus,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { CATEGORIES } from '../data/products';
import {
  ADMIN_EMAIL,
  db,
  getFriendlyFirestoreMessage,
  logFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutUser,
} from '../lib/firebase';
import type { LoycaItem, StockItem, StockStatus } from '../types';

interface LoycaStockViewProps {
  user: User | null;
  authReady: boolean;
  isAdmin: boolean;
  initialSection?: 'loyca' | 'stock';
  onOpenAdminLogin?: () => void;
  onNotify: (msg: string) => void;
}

const STATUS_META: Record<
  StockStatus,
  { label: string; emoji: string; badgeClass: string; btnActive: string }
> = {
  ready: {
    label: 'Ready',
    emoji: '✅',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    btnActive: 'bg-emerald-500 text-white border-emerald-600',
  },
  limited: {
    label: 'Menipis',
    emoji: '⚠️',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
    btnActive: 'bg-amber-400 text-[#2b2100] border-amber-500',
  },
  empty: {
    label: 'Habis',
    emoji: '❌',
    badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
    btnActive: 'bg-rose-500 text-white border-rose-600',
  },
};

function toMillis(ts: unknown): number {
  if (ts && typeof ts === 'object' && 'toMillis' in ts) {
    return (ts as Timestamp).toMillis();
  }
  return Date.now();
}

export function LoycaStockView({
  user,
  authReady,
  isAdmin,
  initialSection = 'loyca',
  onOpenAdminLogin,
  onNotify,
}: LoycaStockViewProps) {
  const [section, setSection] = useState<'loyca' | 'stock'>(initialSection);
  const [loycaItems, setLoycaItems] = useState<LoycaItem[]>([]);
  const [stockItems, setStockItems] = useState<StockItem[]>([]);
  const [loadingLoyca, setLoadingLoyca] = useState(true);
  const [loadingStock, setLoadingStock] = useState(true);
  const [authBusy, setAuthBusy] = useState(false);

  // Stock filter
  const [stockFilter, setStockFilter] = useState<'all' | StockStatus>('all');

  // Admin Loyca Form
  const [showLoycaForm, setShowLoycaForm] = useState(false);
  const [editingLoycaId, setEditingLoycaId] = useState<string | null>(null);
  const [loycaTitle, setLoycaTitle] = useState('');
  const [loycaStamps, setLoycaStamps] = useState('0');
  const [loycaPriceLabel, setLoycaPriceLabel] = useState('');
  const [loycaDesc, setLoycaDesc] = useState('');
  const [loycaSort, setLoycaSort] = useState('1');
  const [loycaActive, setLoycaActive] = useState(true);
  const [savingLoyca, setSavingLoyca] = useState(false);
  const [confirmDeleteLoycaId, setConfirmDeleteLoycaId] = useState<string | null>(null);

  // Admin Stock Form
  const [showStockForm, setShowStockForm] = useState(false);
  const [editingStockId, setEditingStockId] = useState<string | null>(null);
  const [stockAppName, setStockAppName] = useState('');
  const [stockCategory, setStockCategory] = useState(
    `${CATEGORIES[0].emoji} ${CATEGORIES[0].name}`
  );
  const [stockStatus, setStockStatus] = useState<StockStatus>('ready');
  const [stockQtyLabel, setStockQtyLabel] = useState('');
  const [stockNote, setStockNote] = useState('');
  const [savingStock, setSavingStock] = useState(false);
  const [confirmDeleteStockId, setConfirmDeleteStockId] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);

  useEffect(() => {
    setSection(initialSection);
  }, [initialSection]);

  // Real-time listener: PL Loyca
  useEffect(() => {
    if (!authReady) return;
    setLoadingLoyca(true);
    const colPath = 'loyca_items';
    const q = isAdmin
      ? query(collection(db, colPath), limit(60))
      : query(collection(db, colPath), where('active', '==', true), limit(60));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list: LoycaItem[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            title: String(data.title ?? ''),
            stampsRequired: Number(data.stampsRequired ?? 0),
            priceLabel: String(data.priceLabel ?? ''),
            description: String(data.description ?? ''),
            sortOrder: Number(data.sortOrder ?? 0),
            active: Boolean(data.active),
            createdAtMs: toMillis(data.createdAt),
            updatedAtMs: toMillis(data.updatedAt),
          };
        });
        list.sort((a, b) => a.sortOrder - b.sortOrder || a.createdAtMs - b.createdAtMs);
        setLoycaItems(list);
        setLoadingLoyca(false);
      },
      (error) => {
        setLoadingLoyca(false);
        logFirestoreError(error, OperationType.LIST, colPath);
        setSaveError(getFriendlyFirestoreMessage(error));
      }
    );

    return unsubscribe;
  }, [authReady, isAdmin]);

  // Real-time listener: Live Stock Info
  useEffect(() => {
    if (!authReady) return;
    setLoadingStock(true);
    const colPath = 'stock_items';
    const q = query(
      collection(db, colPath),
      where('status', 'in', ['ready', 'limited', 'empty']),
      limit(80)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const list: StockItem[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            appName: String(data.appName ?? ''),
            category: String(data.category ?? ''),
            status: (data.status as StockStatus) ?? 'ready',
            quantityLabel: String(data.quantityLabel ?? ''),
            note: String(data.note ?? ''),
            createdAtMs: toMillis(data.createdAt),
            updatedAtMs: toMillis(data.updatedAt),
          };
        });
        list.sort((a, b) => a.category.localeCompare(b.category) || a.appName.localeCompare(b.appName));
        setStockItems(list);
        setLoadingStock(false);
      },
      (error) => {
        setLoadingStock(false);
        logFirestoreError(error, OperationType.LIST, colPath);
        setSaveError(getFriendlyFirestoreMessage(error));
      }
    );

    return unsubscribe;
  }, [authReady]);

  const filteredStock = useMemo(() => {
    if (stockFilter === 'all') return stockItems;
    return stockItems.filter((item) => item.status === stockFilter);
  }, [stockItems, stockFilter]);

  const stockCounts = useMemo(() => {
    return stockItems.reduce(
      (acc, cur) => {
        acc[cur.status] += 1;
        return acc;
      },
      { ready: 0, limited: 0, empty: 0 }
    );
  }, [stockItems]);

  const handleLogin = async () => {
    if (onOpenAdminLogin) {
      onOpenAdminLogin();
      return;
    }
    setAuthBusy(true);
    try {
      const signed = await signInWithGoogle();
      if (signed.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
        onNotify('Berhasil masuk sebagai Admin!');
      } else {
        onNotify('Masuk sebagai pembeli (mode lihat saja untuk stok & PL Loyca).');
      }
    } catch {
      onNotify('Login dibatalkan atau gagal, coba lagi ya.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    await signOutUser();
    setShowLoycaForm(false);
    setShowStockForm(false);
    onNotify('Berhasil keluar akun.');
  };

  // === Loyca CRUD ===
  const resetLoycaForm = () => {
    setEditingLoycaId(null);
    setLoycaTitle('');
    setLoycaStamps('0');
    setLoycaPriceLabel('');
    setLoycaDesc('');
    setLoycaSort(String(Math.min(999, loycaItems.length + 1)));
    setLoycaActive(true);
    setShowLoycaForm(false);
  };

  const openEditLoyca = (item: LoycaItem) => {
    setEditingLoycaId(item.id);
    setLoycaTitle(item.title);
    setLoycaStamps(String(item.stampsRequired));
    setLoycaPriceLabel(item.priceLabel);
    setLoycaDesc(item.description);
    setLoycaSort(String(item.sortOrder));
    setLoycaActive(item.active);
    setShowLoycaForm(true);
  };

  const handleSaveLoyca = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;
    const title = loycaTitle.trim().slice(0, 80);
    if (!title) {
      onNotify('Judul PL Loyca wajib diisi.');
      return;
    }
    const stampsRequired = Math.max(0, Math.min(100, Math.round(Number(loycaStamps) || 0)));
    const sortOrder = Math.max(0, Math.min(999, Math.round(Number(loycaSort) || 0)));
    const priceLabel = loycaPriceLabel.trim().slice(0, 40);
    const description = loycaDesc.trim().slice(0, 240);

    setSavingLoyca(true);
    const colPath = 'loyca_items';
    try {
      if (editingLoycaId) {
        await updateDoc(doc(db, colPath, editingLoycaId), {
          title,
          stampsRequired,
          priceLabel,
          description,
          sortOrder,
          active: loycaActive,
          updatedAt: serverTimestamp(),
        });
        onNotify('PL Loyca berhasil diperbarui!');
      } else {
        await addDoc(collection(db, colPath), {
          title,
          stampsRequired,
          priceLabel,
          description,
          sortOrder,
          active: loycaActive,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        onNotify('PL Loyca baru berhasil ditambahkan!');
      }
      resetLoycaForm();
    } catch (error) {
      logFirestoreError(
        error,
        editingLoycaId ? OperationType.UPDATE : OperationType.CREATE,
        editingLoycaId ? `${colPath}/${editingLoycaId}` : colPath
      );
      const msg = getFriendlyFirestoreMessage(error);
      setSaveError(msg);
      onNotify(msg);
    } finally {
      setSavingLoyca(false);
    }
  };

  const handleDeleteLoyca = async (id: string) => {
    if (!isAdmin) return;
    const colPath = 'loyca_items';
    try {
      await deleteDoc(doc(db, colPath, id));
      setConfirmDeleteLoycaId(null);
      setSaveError(null);
      onNotify('Item PL Loyca dihapus.');
    } catch (error) {
      logFirestoreError(error, OperationType.DELETE, `${colPath}/${id}`);
      const msg = getFriendlyFirestoreMessage(error);
      setSaveError(msg);
      onNotify(msg);
    }
  };

  const handleSeedLoyca = async () => {
    if (!isAdmin || loycaItems.length > 0) return;
    setSavingLoyca(true);
    const defaults = [
      {
        title: 'Syarat Dapat Stamp Loyca',
        stampsRequired: 0,
        priceLabel: 'Min. Rp20.000',
        description:
          'Minimal order Rp20.000 dalam 1 transaksi untuk mendapatkan 1 stamp Loyalty Card.',
        sortOrder: 1,
      },
      {
        title: 'Reward 4 Stamp',
        stampsRequired: 4,
        priceLabel: 'Diskon 15% (Maks. 15K)',
        description:
          'Tiap terkumpul 4 stamp dapat diskon 15% dengan maksimal potongan Rp15.000.',
        sortOrder: 2,
      },
      {
        title: 'Reward Full 8 Stamp',
        stampsRequired: 8,
        priceLabel: 'Free App Bebas Pilih',
        description:
          'Full 8 stamp dapat gratis 1 aplikasi bebas pilih sesuai yang ada di list PL Loyca.',
        sortOrder: 3,
      },
    ];
    try {
      for (const item of defaults) {
        await addDoc(collection(db, 'loyca_items'), {
          ...item,
          active: true,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      onNotify('Contoh PL Loyca berhasil dibuat!');
    } catch (error) {
      logFirestoreError(error, OperationType.CREATE, 'loyca_items');
      const msg = getFriendlyFirestoreMessage(error);
      setSaveError(msg);
      onNotify(msg);
    } finally {
      setSavingLoyca(false);
    }
  };

  // === Stock CRUD ===
  const resetStockForm = () => {
    setEditingStockId(null);
    setStockAppName('');
    setStockCategory(`${CATEGORIES[0].emoji} ${CATEGORIES[0].name}`);
    setStockStatus('ready');
    setStockQtyLabel('');
    setStockNote('');
    setShowStockForm(false);
  };

  const openEditStock = (item: StockItem) => {
    setEditingStockId(item.id);
    setStockAppName(item.appName);
    setStockCategory(item.category);
    setStockStatus(item.status);
    setStockQtyLabel(item.quantityLabel);
    setStockNote(item.note);
    setShowStockForm(true);
  };

  const handleSaveStock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;
    const appName = stockAppName.trim().slice(0, 60);
    const category = stockCategory.trim().slice(0, 40) || `${CATEGORIES[0].emoji} ${CATEGORIES[0].name}`;
    if (!appName) {
      onNotify('Nama aplikasi wajib diisi.');
      return;
    }
    const quantityLabel = stockQtyLabel.trim().slice(0, 40);
    const note = stockNote.trim().slice(0, 160);

    setSavingStock(true);
    const colPath = 'stock_items';
    try {
      if (editingStockId) {
        await updateDoc(doc(db, colPath, editingStockId), {
          appName,
          category,
          status: stockStatus,
          quantityLabel,
          note,
          updatedAt: serverTimestamp(),
        });
        onNotify('Info stok berhasil diperbarui!');
      } else {
        await addDoc(collection(db, colPath), {
          appName,
          category,
          status: stockStatus,
          quantityLabel,
          note,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        onNotify('Info stok baru berhasil ditambahkan!');
      }
      resetStockForm();
    } catch (error) {
      logFirestoreError(
        error,
        editingStockId ? OperationType.UPDATE : OperationType.CREATE,
        editingStockId ? `${colPath}/${editingStockId}` : colPath
      );
      const msg = getFriendlyFirestoreMessage(error);
      setSaveError(msg);
      onNotify(msg);
    } finally {
      setSavingStock(false);
    }
  };

  const handleQuickStockStatus = async (item: StockItem, nextStatus: StockStatus) => {
    if (!isAdmin || item.status === nextStatus) return;
    try {
      await updateDoc(doc(db, 'stock_items', item.id), {
        appName: item.appName,
        category: item.category,
        status: nextStatus,
        quantityLabel: item.quantityLabel,
        note: item.note,
        updatedAt: serverTimestamp(),
      });
      setSaveError(null);
      onNotify(`Stok ${item.appName} diubah jadi ${STATUS_META[nextStatus].label}`);
    } catch (error) {
      logFirestoreError(error, OperationType.UPDATE, `stock_items/${item.id}`);
      const msg = getFriendlyFirestoreMessage(error);
      setSaveError(msg);
      onNotify(msg);
    }
  };

  const handleDeleteStock = async (id: string) => {
    if (!isAdmin) return;
    try {
      await deleteDoc(doc(db, 'stock_items', id));
      setConfirmDeleteStockId(null);
      setSaveError(null);
      onNotify('Info stok dihapus.');
    } catch (error) {
      logFirestoreError(error, OperationType.DELETE, `stock_items/${id}`);
      const msg = getFriendlyFirestoreMessage(error);
      setSaveError(msg);
      onNotify(msg);
    }
  };

  return (
    <div className="animate-page-enter space-y-5">
      {/* Header + Segmented Switcher */}
      <div className="glow-card rounded-[26px] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display glow-title text-xl sm:text-2xl font-bold text-[#2b2540]">
              {section === 'loyca' ? '🎁 PL Loyca (Loyalty Card)' : '📦 Informasi Stok Live'}
            </h1>
            <p className="text-xs font-semibold text-[#6c6384]">
              Tersimpan otomatis & update real-time dari admin
            </p>
          </div>

          {!user ? (
            <button
              type="button"
              disabled={authBusy}
              onClick={handleLogin}
              className="btn-bounce inline-flex items-center gap-1.5 h-10 px-3.5 rounded-2xl bg-white border border-purple-200 hover:bg-purple-50 text-[#2b2540] text-xs font-bold shadow-xs"
            >
              <LogIn className="w-3.5 h-3.5 text-[#7c3aed]" />
              <span>{authBusy ? 'Memuat...' : 'Login Admin'}</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              {isAdmin && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                  <ShieldCheck className="w-4 h-4" />
                  Mode Admin
                </span>
              )}
              <button
                type="button"
                onClick={handleLogout}
                className="btn-bounce inline-flex items-center gap-1.5 h-9 px-3 rounded-xl bg-white border border-purple-200 text-[#4b3f6b] text-xs font-bold hover:bg-rose-50 hover:text-rose-700"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Keluar</span>
              </button>
            </div>
          )}
        </div>

        {/* Segmented Control */}
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[#f3eeff]">
          <button
            type="button"
            onClick={() => setSection('loyca')}
            className={`btn-bounce h-11 rounded-xl font-display text-sm font-bold flex items-center justify-center gap-1.5 transition-all ${
              section === 'loyca'
                ? 'bg-white text-[#2b2540] shadow-sm'
                : 'text-[#6c6384] hover:text-[#2b2540]'
            }`}
          >
            <Gift className="w-4 h-4 text-pink-500" />
            <span>PL Loyca</span>
          </button>
          <button
            type="button"
            onClick={() => setSection('stock')}
            className={`btn-bounce h-11 rounded-xl font-display text-sm font-bold flex items-center justify-center gap-1.5 transition-all ${
              section === 'stock'
                ? 'bg-white text-[#2b2540] shadow-sm'
                : 'text-[#6c6384] hover:text-[#2b2540]'
            }`}
          >
            <PackageCheck className="w-4 h-4 text-emerald-600" />
            <span>Info Stok</span>
          </button>
        </div>

        {user && !isAdmin && (
          <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-xs font-semibold text-amber-900">
            Kamu login sebagai <b>{user.email}</b> (mode lihat saja). Untuk menambah/mengedit data, login pakai akun admin <b>{ADMIN_EMAIL}</b>.
          </div>
        )}

        {saveError && (
          <div
            role="alert"
            className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 flex items-center justify-between gap-2 text-xs font-bold text-rose-700"
          >
            <span>{saveError}</span>
            <button
              type="button"
              onClick={() => setSaveError(null)}
              aria-label="Tutup pesan"
              className="p-1 rounded-full hover:bg-rose-100"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* ============================
          SECTION 1: PL LOYCA
          ============================ */}
      {section === 'loyca' && (
        <div className="space-y-4">
          {/* Syarat & Ketentuan Resmi Loyca Card */}
          <section className="glow-card rounded-[26px] p-4 sm:p-5 space-y-4 bg-gradient-to-br from-[#fff5fa]/95 via-[#f5f0ff]/95 to-[#eff8ff]/95 border border-purple-200/70">
            <div className="space-y-1">
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#2b2540]">
                🎀 Syarat & Benefit PL Loyca
              </h2>
              <p className="text-xs sm:text-[13px] font-semibold text-[#5a5270]">
                Kumpulkan stamp dari setiap order dan tukarkan hadiah menarik dari Aleyara’s Store!
              </p>
            </div>

            {/* Visual 8-stamp card */}
            <div className="rounded-2xl bg-white/85 border border-pink-100 p-3.5 shadow-xs space-y-2.5">
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {Array.from({ length: 8 }).map((_, idx) => {
                  const num = idx + 1;
                  const isMilestone4 = num === 4;
                  const isMilestone8 = num === 8;
                  return (
                    <div
                      key={num}
                      className={`rounded-2xl py-2.5 px-1.5 flex flex-col items-center justify-center border text-center ${
                        isMilestone8
                          ? 'bg-gradient-to-br from-[#fce7f3] to-[#fde68a] border-pink-300 text-[#831843]'
                          : isMilestone4
                            ? 'bg-gradient-to-br from-[#e0e7ff] to-[#f3e8ff] border-purple-300 text-[#4c1d95]'
                            : 'bg-[#faf8ff] border-purple-100 text-[#6c6384]'
                      }`}
                    >
                      <span className="text-base leading-none" aria-hidden="true">
                        {isMilestone8 ? '🎁' : isMilestone4 ? '💸' : '⭐'}
                      </span>
                      <span className="tabular-nums font-display text-[11px] font-bold mt-1 leading-tight">
                        {isMilestone8 ? 'FREE' : isMilestone4 ? '15%' : `#${num}`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3 Clear Rule Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="rounded-2xl bg-white/90 border border-purple-100 p-3.5 space-y-1">
                <p className="font-display text-xs font-bold text-[#7c3aed]">
                  ✨ Minimal Order
                </p>
                <p className="font-display text-base font-bold text-[#2b2540]">
                  Min. Rp20.000
                </p>
                <p className="text-[11.5px] leading-relaxed text-[#5a5270]">
                  Dapat <b>1 stamp Loyca</b> setiap transaksi minimal <b>20K</b>.
                </p>
              </div>

              <div className="rounded-2xl bg-white/90 border border-purple-100 p-3.5 space-y-1">
                <p className="font-display text-xs font-bold text-[#4f46e5]">
                  💸 Tiap 4 Stamp
                </p>
                <p className="font-display text-base font-bold text-[#2b2540]">
                  Diskon 15%
                </p>
                <p className="text-[11.5px] leading-relaxed text-[#5a5270]">
                  Maksimal potongan <b>Rp15.000</b> untuk transaksi pilihanmu.
                </p>
              </div>

              <div className="rounded-2xl bg-white/90 border border-pink-200 p-3.5 space-y-1">
                <p className="font-display text-xs font-bold text-[#be185d]">
                  🎁 Full 8 Stamp
                </p>
                <p className="font-display text-base font-bold text-[#2b2540]">
                  Free App Bebas Pilih
                </p>
                <p className="text-[11.5px] leading-relaxed text-[#5a5270]">
                  Gratis <b>1 app bebas pilih</b> sesuai yang ada di list PL Loyca.
                </p>
              </div>
            </div>
          </section>

          {isAdmin && (
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  resetLoycaForm();
                  setShowLoycaForm(true);
                }}
                className="glow-btn-primary btn-bounce inline-flex items-center gap-1.5 h-11 px-4 rounded-2xl font-display text-sm font-semibold"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah PL Loyca</span>
              </button>

              {loycaItems.length === 0 && (
                <button
                  type="button"
                  disabled={savingLoyca}
                  onClick={handleSeedLoyca}
                  className="btn-bounce inline-flex items-center gap-1.5 h-11 px-4 rounded-2xl bg-[#fff4bd] border border-[#f5dc78] text-[#4a3700] font-display text-sm font-semibold"
                >
                  <span>Isi Contoh Awal</span>
                </button>
              )}
            </div>
          )}

          {/* Admin Loyca Form */}
          {isAdmin && showLoycaForm && (
            <form
              onSubmit={handleSaveLoyca}
              className="glow-card rounded-[24px] p-4 sm:p-5 space-y-3 border-2 border-purple-200"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-[#2b2540]">
                  {editingLoycaId ? 'Edit Item PL Loyca' : 'Tambah Item PL Loyca'}
                </h2>
                <button
                  type="button"
                  onClick={resetLoycaForm}
                  aria-label="Tutup form"
                  className="p-1.5 rounded-full hover:bg-purple-100 text-[#4b3f6b]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#4b3f6b]">Judul *</span>
                  <input
                    required
                    maxLength={80}
                    value={loycaTitle}
                    onChange={(e) => setLoycaTitle(e.target.value)}
                    placeholder="Contoh: Reward 5 Stempel"
                    className="w-full h-10 px-3 rounded-xl bg-white border border-purple-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-purple-300"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#4b3f6b]">Label Harga / Reward</span>
                  <input
                    maxLength={40}
                    value={loycaPriceLabel}
                    onChange={(e) => setLoycaPriceLabel(e.target.value)}
                    placeholder="Contoh: Diskon Rp5.000 / Gratis!"
                    className="w-full h-10 px-3 rounded-xl bg-white border border-purple-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-purple-300"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#4b3f6b]">Jumlah Stempel</span>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={loycaStamps}
                    onChange={(e) => setLoycaStamps(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-white border border-purple-200 text-sm font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-purple-300"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#4b3f6b]">Urutan Tampil</span>
                  <input
                    type="number"
                    min={0}
                    max={999}
                    value={loycaSort}
                    onChange={(e) => setLoycaSort(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-white border border-purple-200 text-sm font-semibold tabular-nums focus:outline-none focus:ring-2 focus:ring-purple-300"
                  />
                </label>
                <label className="flex items-center gap-2 pt-5 text-xs font-bold text-[#4b3f6b] col-span-2 sm:col-span-1">
                  <input
                    type="checkbox"
                    checked={loycaActive}
                    onChange={(e) => setLoycaActive(e.target.checked)}
                    className="w-4 h-4 accent-purple-600"
                  />
                  Tampilkan ke customer
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#4b3f6b]">Keterangan</span>
                <textarea
                  rows={2}
                  maxLength={240}
                  value={loycaDesc}
                  onChange={(e) => setLoycaDesc(e.target.value)}
                  placeholder="Contoh: Syarat & ketentuan reward..."
                  className="w-full px-3 py-2 rounded-xl bg-white border border-purple-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-purple-300 resize-none"
                />
              </label>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={savingLoyca}
                  className="glow-btn-primary btn-bounce h-10 px-5 rounded-xl font-display text-sm font-semibold"
                >
                  {savingLoyca ? 'Menyimpan...' : 'Simpan PL Loyca'}
                </button>
                <button
                  type="button"
                  onClick={resetLoycaForm}
                  className="btn-bounce h-10 px-4 rounded-xl bg-white border border-purple-200 text-xs font-bold text-[#4b3f6b]"
                >
                  Batal
                </button>
              </div>
            </form>
          )}

          {loadingLoyca ? (
            <div className="glow-card rounded-[24px] p-8 text-center text-sm font-semibold text-[#6c6384]">
              Memuat PL Loyca...
            </div>
          ) : loycaItems.length === 0 ? (
            <div className="glow-card rounded-[24px] p-8 text-center space-y-2">
              <p className="font-display text-lg font-bold text-[#2b2540]">
                Belum ada daftar PL Loyca
              </p>
              <p className="text-sm text-[#5a5270]">
                {isAdmin
                  ? 'Klik “Tambah PL Loyca” atau “Isi Contoh Awal” di atas untuk mulai mengisi.'
                  : 'Admin belum menambahkan daftar Loyalty Card. Cek lagi nanti atau tanya WA ya!'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {loycaItems.map((item) => (
                <div
                  key={item.id}
                  className={`glow-card rounded-[24px] p-4 flex flex-col justify-between gap-3 ${
                    !item.active ? 'opacity-65' : ''
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-base font-bold text-[#2b2540] leading-snug">
                          {item.title}
                        </h3>
                        <p className="text-xs font-semibold text-[#6c6384] mt-0.5">
                          {item.stampsRequired > 0
                            ? `⭐ ${item.stampsRequired} stempel`
                            : '📌 Info Loyalty Card'}
                          {!item.active && ' · Disembunyikan'}
                        </p>
                      </div>
                      {item.priceLabel && (
                        <span className="font-display text-sm font-bold text-[#6d28d9] whitespace-nowrap">
                          {item.priceLabel}
                        </span>
                      )}
                    </div>

                    {item.stampsRequired > 0 && item.stampsRequired <= 12 && (
                      <div className="flex flex-wrap gap-1 pt-0.5" aria-hidden="true">
                        {Array.from({ length: item.stampsRequired }).map((_, idx) => (
                          <span
                            key={idx}
                            className="w-6 h-6 rounded-full bg-gradient-to-tr from-[#ffe4f2] to-[#fff4b8] border border-pink-200 flex items-center justify-center text-[11px]"
                          >
                            ⭐
                          </span>
                        ))}
                      </div>
                    )}

                    {item.description && (
                      <p className="text-xs sm:text-[13px] leading-relaxed text-[#4f4766]">
                        {item.description}
                      </p>
                    )}
                  </div>

                  {isAdmin && (
                    <div className="pt-2.5 border-t border-purple-100 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openEditLoyca(item)}
                        className="btn-bounce inline-flex items-center gap-1 h-8 px-3 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-bold"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        Edit
                      </button>
                      {confirmDeleteLoycaId === item.id ? (
                        <>
                          <button
                            type="button"
                            onClick={() => handleDeleteLoyca(item.id)}
                            className="btn-bounce h-8 px-3 rounded-xl bg-rose-600 text-white text-xs font-bold"
                          >
                            Hapus
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteLoycaId(null)}
                            className="btn-bounce h-8 px-2.5 rounded-xl bg-white border border-purple-200 text-xs font-bold text-[#4b3f6b]"
                          >
                            Batal
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteLoycaId(item.id)}
                          aria-label={`Hapus ${item.title}`}
                          className="btn-bounce inline-flex items-center gap-1 h-8 px-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ============================
          SECTION 2: INFORMASI STOK
          ============================ */}
      {section === 'stock' && (
        <div className="space-y-4">
          {/* Status Summary Filter */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                { key: 'all', label: `Semua (${stockItems.length})` },
                { key: 'ready', label: `✅ Ready (${stockCounts.ready})` },
                { key: 'limited', label: `⚠️ Menipis (${stockCounts.limited})` },
                { key: 'empty', label: `❌ Habis (${stockCounts.empty})` },
              ] as const
            ).map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setStockFilter(tab.key)}
                className={`btn-bounce h-9 px-3.5 rounded-xl text-xs font-bold border transition-all whitespace-nowrap ${
                  stockFilter === tab.key
                    ? 'glow-tab-active border-purple-300 text-[#2b2540]'
                    : 'bg-white/90 border-purple-100 text-[#5a5270] hover:border-purple-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {isAdmin && (
            <button
              type="button"
              onClick={() => {
                resetStockForm();
                setShowStockForm(true);
              }}
              className="glow-btn-primary btn-bounce inline-flex items-center gap-1.5 h-11 px-4 rounded-2xl font-display text-sm font-semibold"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Info Stok</span>
            </button>
          )}

          {/* Admin Stock Form */}
          {isAdmin && showStockForm && (
            <form
              onSubmit={handleSaveStock}
              className="glow-card rounded-[24px] p-4 sm:p-5 space-y-3 border-2 border-purple-200"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-[#2b2540]">
                  {editingStockId ? 'Edit Info Stok' : 'Tambah Info Stok'}
                </h2>
                <button
                  type="button"
                  onClick={resetStockForm}
                  aria-label="Tutup form"
                  className="p-1.5 rounded-full hover:bg-purple-100 text-[#4b3f6b]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#4b3f6b]">
                    Nama Aplikasi / Paket *
                  </span>
                  <input
                    required
                    maxLength={60}
                    value={stockAppName}
                    onChange={(e) => setStockAppName(e.target.value)}
                    placeholder="Contoh: NETFLIX 1P1U"
                    className="w-full h-10 px-3 rounded-xl bg-white border border-purple-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-purple-300"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#4b3f6b]">Kategori</span>
                  <select
                    value={stockCategory}
                    onChange={(e) => setStockCategory(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-white border border-purple-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-purple-300"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat.id} value={`${cat.emoji} ${cat.name}`}>
                        {cat.emoji} {cat.name}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <span className="block text-xs font-bold text-[#4b3f6b]">Status</span>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['ready', 'limited', 'empty'] as StockStatus[]).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStockStatus(st)}
                        className={`btn-bounce h-10 rounded-xl border text-xs font-bold ${
                          stockStatus === st
                            ? STATUS_META[st].btnActive
                            : 'bg-white border-purple-100 text-[#5a5270]'
                        }`}
                      >
                        {STATUS_META[st].label}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#4b3f6b]">Label Jumlah</span>
                  <input
                    maxLength={40}
                    value={stockQtyLabel}
                    onChange={(e) => setStockQtyLabel(e.target.value)}
                    placeholder="Contoh: Sisa 2 slot / Ready banyak"
                    className="w-full h-10 px-3 rounded-xl bg-white border border-purple-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-purple-300"
                  />
                </label>
              </div>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#4b3f6b]">Catatan</span>
                <input
                  maxLength={160}
                  value={stockNote}
                  onChange={(e) => setStockNote(e.target.value)}
                  placeholder="Contoh: Restock tiap jam 19.00 WIB"
                  className="w-full h-10 px-3 rounded-xl bg-white border border-purple-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-purple-300"
                />
              </label>

              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={savingStock}
                  className="glow-btn-primary btn-bounce h-10 px-5 rounded-xl font-display text-sm font-semibold"
                >
                  {savingStock ? 'Menyimpan...' : 'Simpan Stok'}
                </button>
                <button
                  type="button"
                  onClick={resetStockForm}
                  className="btn-bounce h-10 px-4 rounded-xl bg-white border border-purple-200 text-xs font-bold text-[#4b3f6b]"
                >
                  Batal
                </button>
              </div>
            </form>
          )}

          {loadingStock ? (
            <div className="glow-card rounded-[24px] p-8 text-center text-sm font-semibold text-[#6c6384]">
              Memuat informasi stok...
            </div>
          ) : filteredStock.length === 0 ? (
            <div className="glow-card rounded-[24px] p-8 text-center space-y-2">
              <p className="font-display text-lg font-bold text-[#2b2540]">
                Belum ada info stok di filter ini
              </p>
              <p className="text-sm text-[#5a5270]">
                {isAdmin
                  ? 'Klik “Tambah Info Stok” untuk memperbarui ketersediaan aplikasi.'
                  : 'Tanyakan stok langsung ke admin WhatsApp ya!'}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredStock.map((item) => {
                const meta = STATUS_META[item.status];
                return (
                  <div
                    key={item.id}
                    className="glow-card rounded-[22px] p-4 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[11px] font-bold text-[#6c6384]">
                          {item.category}
                        </p>
                        <h3 className="font-display text-base font-bold text-[#2b2540] leading-snug">
                          {item.appName}
                        </h3>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl border text-xs font-bold whitespace-nowrap ${meta.badgeClass}`}
                      >
                        <span aria-hidden="true">{meta.emoji}</span>
                        {meta.label}
                      </span>
                    </div>

                    {(item.quantityLabel || item.note) && (
                      <div className="text-xs text-[#4f4766] space-y-0.5">
                        {item.quantityLabel && (
                          <p className="font-bold text-[#6d28d9]">{item.quantityLabel}</p>
                        )}
                        {item.note && <p>{item.note}</p>}
                      </div>
                    )}

                    {isAdmin && (
                      <div className="pt-2.5 border-t border-purple-100 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex gap-1">
                          {(['ready', 'limited', 'empty'] as StockStatus[]).map((st) => (
                            <button
                              key={st}
                              type="button"
                              onClick={() => handleQuickStockStatus(item, st)}
                              className={`btn-bounce h-7 px-2 rounded-lg border text-[11px] font-bold ${
                                item.status === st
                                  ? STATUS_META[st].btnActive
                                  : 'bg-white border-purple-100 text-[#6c6384]'
                              }`}
                            >
                              {STATUS_META[st].label}
                            </button>
                          ))}
                        </div>

                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditStock(item)}
                            className="btn-bounce h-7 px-2.5 rounded-lg bg-sky-50 text-sky-700 text-[11px] font-bold inline-flex items-center gap-1"
                          >
                            <Pencil className="w-3 h-3" />
                            Edit
                          </button>
                          {confirmDeleteStockId === item.id ? (
                            <button
                              type="button"
                              onClick={() => handleDeleteStock(item.id)}
                              className="btn-bounce h-7 px-2.5 rounded-lg bg-rose-600 text-white text-[11px] font-bold"
                            >
                              Hapus
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteStockId(item.id)}
                              aria-label={`Hapus ${item.appName}`}
                              className="btn-bounce h-7 px-2 rounded-lg bg-rose-50 text-rose-700 text-[11px] font-bold"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
