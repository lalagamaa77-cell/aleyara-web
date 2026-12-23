import { useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  deleteDoc,
  doc,
  serverTimestamp,
  writeBatch,
} from 'firebase/firestore';
import {
  Check,
  Copy,
  Database,
  Eye,
  EyeOff,
  Gift,
  Lock,
  LogOut,
  MessageSquareHeart,
  PackageCheck,
  Pencil,
  Plus,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { CATEGORIES, PRODUCTS as DEFAULT_PRODUCTS } from '../data/products';
import {
  ADMIN_EMAIL,
  db,
  getFriendlyAuthError,
  getFriendlyFirestoreMessage,
  logFirestoreError,
  OperationType,
  signInWithEmail,
  signInWithGoogle,
  signOutUser,
} from '../lib/firebase';
import type { ProductAddon, ProductItem, ProductPlan } from '../types';
import { formatRupiah } from '../utils/format';
import {
  makeLocalId,
  makeProductSlug,
  sanitizeProductPayload,
  saveProductRealtime,
} from '../utils/productSync';
import { AppLogo } from './AppLogo';

interface AdminViewProps {
  user: User | null;
  isAdmin: boolean;
  allProducts: ProductItem[];
  cloudIdSet: Set<string>;
  onOpenLoyca: (sub: 'loyca' | 'stock') => void;
  onOpenTesti: () => void;
  onNotify: (msg: string) => void;
}

const makeSlug = makeProductSlug;
const makeUid = makeLocalId;

export function AdminView({
  user,
  isAdmin,
  allProducts,
  cloudIdSet,
  onOpenLoyca,
  onOpenTesti,
  onNotify,
}: AdminViewProps) {
  // Login state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [copiedUid, setCopiedUid] = useState(false);

  // Pricelist manager state
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState<string>('all');
  const [importing, setImporting] = useState(false);
  const [adminError, setAdminError] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Product editor state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showEditor, setShowEditor] = useState(false);
  const [formName, setFormName] = useState('');
  const [formCategoryId, setFormCategoryId] = useState('education');
  const [formBrandColor, setFormBrandColor] = useState('#7C3AED');
  const [formInitials, setFormInitials] = useState('');
  const [formSimpleIconKey, setFormSimpleIconKey] = useState('');
  const [formSortOrder, setFormSortOrder] = useState('1');
  const [formActive, setFormActive] = useState(true);
  const [formNotesText, setFormNotesText] = useState('');
  const [formPlans, setFormPlans] = useState<ProductPlan[]>([]);
  const [formAddons, setFormAddons] = useState<ProductAddon[]>([]);
  const [saving, setSaving] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allProducts.filter((p) => {
      if (catFilter !== 'all' && p.categoryId !== catFilter) return false;
      if (q && !p.name.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [allProducts, search, catFilter]);

  const missingCloudCount = useMemo(
    () => allProducts.filter((p) => !cloudIdSet.has(p.id)).length,
    [allProducts, cloudIdSet]
  );

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthBusy(true);
    try {
      await signInWithEmail(email, password);
      setPassword('');
      onNotify('Berhasil masuk!');
    } catch (err) {
      setAuthError(getFriendlyAuthError(err));
    } finally {
      setAuthBusy(false);
    }
  };

  const handleGoogleLogin = async () => {
    setAuthError(null);
    setAuthBusy(true);
    try {
      await signInWithGoogle();
      onNotify('Berhasil masuk dengan Google!');
    } catch (err) {
      setAuthError(getFriendlyAuthError(err));
    } finally {
      setAuthBusy(false);
    }
  };

  const handleCopyUid = async () => {
    if (!user) return;
    try {
      await navigator.clipboard.writeText(user.uid);
      setCopiedUid(true);
      onNotify('UID berhasil disalin!');
      window.setTimeout(() => setCopiedUid(false), 1800);
    } catch {
      onNotify('Gagal menyalin, salin manual ya.');
    }
  };

  // === Import all 41 default products into Firestore ===
  const handleImportDefaults = async () => {
    if (!isAdmin) return;
    setImporting(true);
    setAdminError(null);
    try {
      const batch = writeBatch(db);
      DEFAULT_PRODUCTS.forEach((p, idx) => {
        const docId = makeSlug(p.id || p.slug || p.name);
        if (cloudIdSet.has(docId)) return;
        const ref = doc(db, 'products', docId);
        const sanitized = sanitizeProductPayload({
          ...p,
          slug: docId,
          sortOrder: idx + 1,
          active: true,
        });
        batch.set(ref, {
          ...sanitized,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      });
      await batch.commit();
      onNotify('Semua pricelist bawaan berhasil tersinkron ke database!');
    } catch (error) {
      logFirestoreError(error, OperationType.WRITE, 'products');
      setAdminError(getFriendlyFirestoreMessage(error));
    } finally {
      setImporting(false);
    }
  };

  // === Product Editor helpers ===
  const openNewProduct = () => {
    setEditingId(null);
    setFormName('');
    setFormCategoryId('education');
    setFormBrandColor('#7C3AED');
    setFormInitials('');
    setFormSimpleIconKey('');
    setFormSortOrder(String(Math.min(999, allProducts.length + 1)));
    setFormActive(true);
    setFormNotesText('');
    setFormPlans([
      {
        id: makeUid('plan'),
        name: 'Sharing',
        options: [{ id: makeUid('opt'), duration: '1bln', price: 20000 }],
      },
    ]);
    setFormAddons([]);
    setAdminError(null);
    setShowEditor(true);
  };

  const openEditProduct = (p: ProductItem) => {
    setEditingId(p.id);
    setFormName(p.name);
    setFormCategoryId(p.categoryId);
    setFormBrandColor(p.brandColor || '#7C3AED');
    setFormInitials(p.initials || '');
    setFormSimpleIconKey(p.simpleIconKey || '');
    setFormSortOrder(String(p.sortOrder ?? 1));
    setFormActive(p.active !== false);
    setFormNotesText((p.notes ?? []).join('\n'));
    setFormPlans(
      p.plans.map((pl) => ({
        id: pl.id || makeUid('plan'),
        name: pl.name,
        options: pl.options.map((o) => ({ ...o, id: o.id || makeUid('opt') })),
      }))
    );
    setFormAddons((p.addons ?? []).map((a) => ({ ...a, id: a.id || makeUid('addon') })));
    setAdminError(null);
    setShowEditor(true);
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin) return;
    const cleanName = formName.trim().slice(0, 60);
    if (!cleanName) {
      setAdminError('Nama aplikasi wajib diisi.');
      return;
    }
    const cleanPlans = formPlans
      .map((pl) => ({
        id: pl.id || makeUid('plan'),
        name: pl.name.trim().slice(0, 60) || 'Paket',
        options: pl.options
          .filter((o) => o.duration.trim().length > 0)
          .slice(0, 20)
          .map((o) => ({
            id: o.id || makeUid('opt'),
            duration: o.duration.trim().slice(0, 40),
            price: Math.max(0, Math.round(Number(o.price) || 0)),
            ...(o.note?.trim() ? { note: o.note.trim().slice(0, 80) } : {}),
          })),
      }))
      .filter((pl) => pl.options.length > 0)
      .slice(0, 12);

    if (cleanPlans.length === 0) {
      setAdminError('Minimal harus ada 1 tipe paket dengan 1 durasi harga.');
      return;
    }

    const cleanAddons = formAddons
      .filter((a) => a.name.trim().length > 0)
      .slice(0, 10)
      .map((a) => ({
        id: a.id || makeUid('addon'),
        name: a.name.trim().slice(0, 50),
        price: Math.max(0, Math.round(Number(a.price) || 0)),
      }));

    const cleanNotes = formNotesText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .slice(0, 10)
      .map((line) => line.slice(0, 200));

    const slug = makeSlug(cleanName);
    const initials = (formInitials.trim() || cleanName.slice(0, 2).toUpperCase()).slice(0, 4);
    const sortOrder = Math.max(0, Math.min(999, Math.round(Number(formSortOrder) || 0)));

    setSaving(true);
    setAdminError(null);
    const payload = {
      slug,
      name: cleanName,
      categoryId: formCategoryId,
      brandColor: (formBrandColor.trim() || '#7C3AED').slice(0, 20),
      textColor: '',
      initials,
      simpleIconKey: formSimpleIconKey.trim().slice(0, 40),
      plans: cleanPlans,
      addons: cleanAddons,
      notes: cleanNotes,
      sortOrder,
      active: formActive,
    };

    try {
      const targetId = editingId ?? makeSlug(cleanName);
      const existsInCloud = editingId ? cloudIdSet.has(editingId) : cloudIdSet.has(targetId);
      await saveProductRealtime({
        docId: targetId,
        existsInCloud,
        data: payload,
      });
      onNotify(`${cleanName} berhasil disimpan permanen & aktif real-time!`);
      setShowEditor(false);
      setEditingId(null);
    } catch (error) {
      logFirestoreError(
        error,
        editingId && cloudIdSet.has(editingId) ? OperationType.UPDATE : OperationType.CREATE,
        `products/${editingId ?? makeSlug(cleanName)}`
      );
      setAdminError(getFriendlyFirestoreMessage(error));
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!isAdmin) return;
    const item = allProducts.find((p) => p.id === id);
    try {
      if (cloudIdSet.has(id)) {
        await deleteDoc(doc(db, 'products', id));
      } else if (item) {
        // Hide built-in product cleanly by saving active: false override
        await saveProductRealtime({
          docId: id,
          existsInCloud: false,
          data: { ...item, active: false },
        });
      }
      setConfirmDeleteId(null);
      onNotify('Produk dihapus / disembunyikan dari katalog.');
    } catch (error) {
      logFirestoreError(error, OperationType.DELETE, `products/${id}`);
      setAdminError(getFriendlyFirestoreMessage(error));
    }
  };

  // === NOT LOGGED IN ===
  if (!user) {
    return (
      <div className="animate-page-enter space-y-5 max-w-lg mx-auto">
        <section className="glow-card rounded-[28px] p-5 sm:p-7 space-y-5">
          <div className="text-center space-y-1.5">
            <div className="mx-auto w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#d8efff] via-[#ffe4f2] to-[#fff5cc] flex items-center justify-center shadow-sm">
              <Lock className="w-7 h-7 text-[#7c3aed]" />
            </div>
            <h1 className="font-display glow-title text-2xl font-bold text-[#2b2540]">
              Login Admin
            </h1>
            <p className="text-xs sm:text-sm font-semibold text-[#5a5270]">
              Masuk untuk menambah & mengedit Pricelist Harga, PL Loyca, Info Stok, serta moderasi Testimoni.
            </p>
          </div>

          <form onSubmit={handleEmailLogin} className="space-y-3.5">
            <label className="block space-y-1">
              <span className="text-xs font-bold text-[#4b3f6b]">Email Admin</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                autoComplete="email"
                className="w-full h-11 px-3.5 rounded-2xl bg-white border border-purple-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-purple-300"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-bold text-[#4b3f6b]">Password</span>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className="w-full h-11 pl-3.5 pr-11 rounded-2xl bg-white border border-purple-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-purple-300"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((s) => !s)}
                  aria-label={showPass ? 'Sembunyikan password' : 'Lihat password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#7c7296] hover:text-[#2b2540]"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </label>

            {authError && (
              <p role="alert" className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-bold text-rose-700">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authBusy}
              className="glow-btn-primary btn-bounce w-full h-12 rounded-2xl font-display font-bold text-sm"
            >
              {authBusy ? 'Memproses...' : 'Masuk dengan Email & Password'}
            </button>
          </form>

          <div className="flex items-center gap-3 text-xs font-bold text-[#877ca3]">
            <div className="flex-1 h-px bg-purple-200/70" />
            <span>atau</span>
            <div className="flex-1 h-px bg-purple-200/70" />
          </div>

          <button
            type="button"
            disabled={authBusy}
            onClick={handleGoogleLogin}
            className="btn-bounce w-full h-11 rounded-2xl bg-white border border-purple-200 hover:bg-purple-50 text-[#2b2540] font-display font-bold text-sm shadow-xs"
          >
            Masuk dengan Google ({ADMIN_EMAIL})
          </button>

          <div className="rounded-2xl bg-[#f7f4ff] border border-purple-100 p-3.5 text-xs text-[#4f4766] leading-relaxed space-y-1">
            <p className="font-bold text-[#4c1d95]">Cara aktifkan login Email & Password di Firebase:</p>
            <ol className="list-decimal pl-4 space-y-0.5">
              <li>Buka Firebase Console → <b>Authentication</b> → <b>Sign-in method</b> → aktifkan <b>Email/Password</b>.</li>
              <li>Buat akun admin di tab <b>Users</b> → <b>Add user</b>, lalu salin <b>User UID</b>-nya.</li>
              <li>Buka <b>Firestore Database</b> → buat collection <b>admins</b> → Document ID = <b>UID tadi</b> → field <b>role</b> = <b>"admin"</b>.</li>
            </ol>
          </div>
        </section>
      </div>
    );
  }

  // === SIGNED IN, BUT NOT YET ADMIN ===
  if (!isAdmin) {
    return (
      <div className="animate-page-enter space-y-4 max-w-lg mx-auto">
        <section className="glow-card rounded-[28px] p-6 space-y-4">
          <h1 className="font-display text-xl font-bold text-[#2b2540]">
            Akun Belum Terdaftar Sebagai Admin
          </h1>
          <p className="text-sm text-[#4f4766] leading-relaxed">
            Kamu sedang masuk sebagai <b>{user.email}</b>. Jika ini akun Email/Password baru yang baru kamu buat di Firebase Console, tambahkan UID berikut ke Firestore collection <b>admins</b> (Document ID = UID di bawah, field <b>role</b>: <b>"admin"</b>), lalu refresh halaman ini.
          </p>

          <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#f7f4ff] border border-purple-200 px-3.5 py-2.5">
            <code className="text-xs font-bold text-[#4c1d95] break-all">
              {user.uid}
            </code>
            <button
              type="button"
              onClick={handleCopyUid}
              className="btn-bounce shrink-0 inline-flex items-center gap-1 h-8 px-3 rounded-xl bg-white border border-purple-200 text-xs font-bold text-[#2b2540]"
            >
              {copiedUid ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedUid ? 'Disalin' : 'Salin UID'}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => signOutUser()}
            className="btn-bounce inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar</span>
          </button>
        </section>
      </div>
    );
  }

  // === ADMIN DASHBOARD ===
  return (
    <div className="animate-page-enter space-y-5">
      {/* Header */}
      <section className="glow-card rounded-[26px] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display glow-title text-xl sm:text-2xl font-bold text-[#2b2540] flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-emerald-600" />
              <span>Panel Admin Toko</span>
            </h1>
            <p className="text-xs font-semibold text-[#6c6384]">
              Login sebagai {user.email} · Semua perubahan tersimpan real-time
            </p>
          </div>

          <button
            type="button"
            onClick={() => signOutUser()}
            className="btn-bounce inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-white border border-purple-200 text-[#4b3f6b] text-xs font-bold hover:bg-rose-50 hover:text-rose-700"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar</span>
          </button>
        </div>

        {/* Quick Jump to PL Loyca, Info Stok, Testimoni */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => onOpenLoyca('loyca')}
            className="btn-bounce rounded-2xl bg-[#f3eeff] border border-purple-200 px-4 py-3 text-left flex items-center gap-2.5 hover:bg-[#e8deff]"
          >
            <Gift className="w-5 h-5 text-pink-500 shrink-0" />
            <div>
              <p className="font-display text-sm font-bold text-[#2b2540]">Kelola PL Loyca</p>
              <p className="text-[11px] font-semibold text-[#6c6384]">Tambah / edit reward</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onOpenLoyca('stock')}
            className="btn-bounce rounded-2xl bg-[#e9fff5] border border-emerald-200 px-4 py-3 text-left flex items-center gap-2.5 hover:bg-[#d6fced]"
          >
            <PackageCheck className="w-5 h-5 text-emerald-600 shrink-0" />
            <div>
              <p className="font-display text-sm font-bold text-[#2b2540]">Kelola Info Stok</p>
              <p className="text-[11px] font-semibold text-[#065f46]">Ready / Menipis / Habis</p>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenTesti}
            className="btn-bounce rounded-2xl bg-[#ffeaf4] border border-pink-200 px-4 py-3 text-left flex items-center gap-2.5 hover:bg-[#ffdced]"
          >
            <MessageSquareHeart className="w-5 h-5 text-pink-600 shrink-0" />
            <div>
              <p className="font-display text-sm font-bold text-[#2b2540]">Moderasi Testi</p>
              <p className="text-[11px] font-semibold text-[#9d174d]">Pantau / hapus ulasan</p>
            </div>
          </button>
        </div>
      </section>

      {/* Pricelist Management */}
      <section className="glow-card rounded-[26px] p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[#2b2540]">
              🏷️ Kelola Pricelist Harga
            </h2>
            <p className="text-xs font-semibold text-[#6c6384]">
              {allProducts.length} aplikasi siap diedit langsung · {cloudIdSet.size} tersimpan di Firebase
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {missingCloudCount > 0 && (
              <button
                type="button"
                disabled={importing}
                onClick={handleImportDefaults}
                className="btn-bounce inline-flex items-center gap-1.5 h-10 px-4 rounded-xl bg-[#fff4bd] border border-[#f5dc78] text-[#4a3700] font-display text-xs sm:text-sm font-bold"
              >
                <Database className="w-4 h-4" />
                <span>{importing ? 'Menyinkronkan...' : `Sinkronkan Semua (${missingCloudCount})`}</span>
              </button>
            )}

            <button
              type="button"
              onClick={openNewProduct}
              className="glow-btn-primary btn-bounce inline-flex items-center gap-1.5 h-10 px-4 rounded-xl font-display text-xs sm:text-sm font-bold"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Aplikasi</span>
            </button>
          </div>
        </div>

        {adminError && (
          <div role="alert" className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-bold text-rose-700 flex items-center justify-between gap-2">
            <span>{adminError}</span>
            <button type="button" onClick={() => setAdminError(null)} aria-label="Tutup">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Search & Category Filter */}
        {!showEditor && (
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#877ca3]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari aplikasi..."
                className="w-full h-10 pl-9 pr-3 rounded-xl bg-white border border-purple-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-purple-300"
              />
            </div>
            <select
              value={catFilter}
              onChange={(e) => setCatFilter(e.target.value)}
              className="h-10 px-3 rounded-xl bg-white border border-purple-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-purple-300"
            >
              <option value="all">Semua Kategori</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.emoji} {c.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Product Add / Edit Form */}
        {showEditor && (
          <form
            onSubmit={handleSaveProduct}
            className="rounded-2xl bg-[#fbf9ff] border-2 border-purple-200 p-4 space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-[#2b2540]">
                {editingId ? `Edit Pricelist: ${formName}` : 'Tambah Aplikasi Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setShowEditor(false)}
                className="p-1.5 rounded-full hover:bg-purple-100"
                aria-label="Tutup"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#4b3f6b]">Nama Aplikasi *</span>
                <input
                  required
                  maxLength={60}
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Contoh: NETFLIX"
                  className="w-full h-10 px-3 rounded-xl bg-white border border-purple-200 text-sm font-semibold"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#4b3f6b]">Kategori *</span>
                <select
                  value={formCategoryId}
                  onChange={(e) => setFormCategoryId(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl bg-white border border-purple-200 text-sm font-semibold"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.emoji} {c.name}
                    </option>
                  ))}
                </select>
              </label>

              <label className="block space-y-1">
                <span className="text-xs font-bold text-[#4b3f6b]">Inisial Logo (1-4 huruf)</span>
                <input
                  maxLength={4}
                  value={formInitials}
                  onChange={(e) => setFormInitials(e.target.value.toUpperCase())}
                  placeholder="NF"
                  className="w-full h-10 px-3 rounded-xl bg-white border border-purple-200 text-sm font-semibold"
                />
              </label>

              <div className="grid grid-cols-2 gap-2">
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#4b3f6b]">Warna</span>
                  <input
                    type="color"
                    value={formBrandColor.startsWith('#') ? formBrandColor : '#7C3AED'}
                    onChange={(e) => setFormBrandColor(e.target.value)}
                    className="w-full h-10 rounded-xl bg-white border border-purple-200 cursor-pointer"
                  />
                </label>
                <label className="block space-y-1">
                  <span className="text-xs font-bold text-[#4b3f6b]">Urutan</span>
                  <input
                    type="number"
                    min={0}
                    max={999}
                    value={formSortOrder}
                    onChange={(e) => setFormSortOrder(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-white border border-purple-200 text-sm font-semibold tabular-nums"
                  />
                </label>
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs font-bold text-[#4b3f6b]">
              <input
                type="checkbox"
                checked={formActive}
                onChange={(e) => setFormActive(e.target.checked)}
                className="w-4 h-4 accent-purple-600"
              />
              Tampilkan di Katalog Customer
            </label>

            {/* Plans & Options */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold text-[#2b2540]">
                  Tipe Paket & Harga
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setFormPlans((prev) => [
                      ...prev,
                      {
                        id: makeUid('plan'),
                        name: '',
                        options: [{ id: makeUid('opt'), duration: '1bln', price: 0 }],
                      },
                    ])
                  }
                  className="btn-bounce inline-flex items-center gap-1 h-8 px-3 rounded-xl bg-purple-100 text-[#4c1d95] text-xs font-bold"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Tambah Tipe Paket
                </button>
              </div>

              {formPlans.map((plan, pIdx) => (
                <div
                  key={plan.id}
                  className="rounded-2xl bg-white border border-purple-200/80 p-3 space-y-2.5"
                >
                  <div className="flex items-center gap-2">
                    <input
                      value={plan.name}
                      onChange={(e) => {
                        const val = e.target.value;
                        setFormPlans((prev) =>
                          prev.map((pl, idx) =>
                            idx === pIdx ? { ...pl, name: val } : pl
                          )
                        );
                      }}
                      placeholder="Nama tipe (mis. Sharing 5U / Private / Famplan)"
                      className="flex-1 h-9 px-3 rounded-xl bg-[#f9f7ff] border border-purple-200 text-xs sm:text-sm font-bold"
                    />
                    {formPlans.length > 1 && (
                      <button
                        type="button"
                        onClick={() =>
                          setFormPlans((prev) => prev.filter((_, idx) => idx !== pIdx))
                        }
                        aria-label="Hapus tipe paket"
                        className="p-2 rounded-xl text-rose-500 hover:bg-rose-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="space-y-2 pl-2 border-l-2 border-purple-100">
                    {plan.options.map((opt, oIdx) => (
                      <div key={opt.id} className="grid grid-cols-12 gap-1.5 items-center">
                        <input
                          value={opt.duration}
                          onChange={(e) => {
                            const val = e.target.value;
                            setFormPlans((prev) =>
                              prev.map((pl, idx) =>
                                idx === pIdx
                                  ? {
                                      ...pl,
                                      options: pl.options.map((o, j) =>
                                        j === oIdx ? { ...o, duration: val } : o
                                      ),
                                    }
                                  : pl
                              )
                            );
                          }}
                          placeholder="Durasi (mis. 1bln)"
                          className="col-span-5 h-9 px-2.5 rounded-lg border border-purple-200 text-xs font-semibold"
                        />
                        <input
                          type="number"
                          min={0}
                          value={opt.price}
                          onChange={(e) => {
                            const val = Number(e.target.value) || 0;
                            setFormPlans((prev) =>
                              prev.map((pl, idx) =>
                                idx === pIdx
                                  ? {
                                      ...pl,
                                      options: pl.options.map((o, j) =>
                                        j === oIdx ? { ...o, price: val } : o
                                      ),
                                    }
                                  : pl
                              )
                            );
                          }}
                          placeholder="Harga (Rp)"
                          className="col-span-5 h-9 px-2.5 rounded-lg border border-purple-200 text-xs font-semibold tabular-nums"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setFormPlans((prev) =>
                              prev.map((pl, idx) =>
                                idx === pIdx
                                  ? {
                                      ...pl,
                                      options: pl.options.filter((_, j) => j !== oIdx),
                                    }
                                  : pl
                              )
                            )
                          }
                          aria-label="Hapus durasi"
                          className="col-span-2 h-9 flex items-center justify-center rounded-lg text-rose-500 hover:bg-rose-50"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}

                    <button
                      type="button"
                      onClick={() =>
                        setFormPlans((prev) =>
                          prev.map((pl, idx) =>
                            idx === pIdx
                              ? {
                                  ...pl,
                                  options: [
                                    ...pl.options,
                                    { id: makeUid('opt'), duration: '', price: 0 },
                                  ],
                                }
                              : pl
                          )
                        )
                      }
                      className="text-xs font-bold text-[#6d28d9] hover:underline"
                    >
                      + Tambah Durasi
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Add-ons */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold text-[#2b2540]">
                  Opsi Tambahan / Add-on (opsional)
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setFormAddons((prev) => [
                      ...prev,
                      { id: makeUid('addon'), name: '', price: 0 },
                    ])
                  }
                  className="text-xs font-bold text-[#6d28d9] hover:underline"
                >
                  + Tambah Opsi
                </button>
              </div>
              {formAddons.map((addon, idx) => (
                <div key={addon.id} className="grid grid-cols-12 gap-1.5 items-center">
                  <input
                    value={addon.name}
                    onChange={(e) => {
                      const val = e.target.value;
                      setFormAddons((prev) =>
                        prev.map((a, i) => (i === idx ? { ...a, name: val } : a))
                      );
                    }}
                    placeholder="Nama opsi (mis. Akun seller)"
                    className="col-span-6 h-9 px-2.5 rounded-lg bg-white border border-purple-200 text-xs font-semibold"
                  />
                  <input
                    type="number"
                    min={0}
                    value={addon.price}
                    onChange={(e) => {
                      const val = Number(e.target.value) || 0;
                      setFormAddons((prev) =>
                        prev.map((a, i) => (i === idx ? { ...a, price: val } : a))
                      );
                    }}
                    placeholder="Harga"
                    className="col-span-4 h-9 px-2.5 rounded-lg bg-white border border-purple-200 text-xs font-semibold tabular-nums"
                  />
                  <button
                    type="button"
                    onClick={() => setFormAddons((prev) => prev.filter((_, i) => i !== idx))}
                    className="col-span-2 h-9 flex items-center justify-center rounded-lg text-rose-500 hover:bg-rose-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>

            <label className="block space-y-1">
              <span className="text-xs font-bold text-[#4b3f6b]">
                Catatan Produk (1 catatan per baris, opsional)
              </span>
              <textarea
                rows={2}
                value={formNotesText}
                onChange={(e) => setFormNotesText(e.target.value)}
                placeholder="Contoh: Indplan wajib akun fresh."
                className="w-full px-3 py-2 rounded-xl bg-white border border-purple-200 text-xs font-semibold resize-none"
              />
            </label>

            <div className="flex gap-2">
              <button
                type="submit"
                disabled={saving}
                className="glow-btn-primary btn-bounce h-11 px-6 rounded-xl font-display text-sm font-bold"
              >
                {saving ? 'Menyimpan...' : 'Simpan Produk'}
              </button>
              <button
                type="button"
                onClick={() => setShowEditor(false)}
                className="btn-bounce h-11 px-4 rounded-xl bg-white border border-purple-200 text-xs font-bold text-[#4b3f6b]"
              >
                Batal
              </button>
            </div>
          </form>
        )}

        {/* Product List (Always shows all 41+ merged apps!) */}
        {!showEditor && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {filteredProducts.map((p) => {
              const cat = CATEGORIES.find((c) => c.id === p.categoryId);
              const lowest = Math.min(
                ...p.plans.flatMap((pl) => pl.options.map((o) => o.price))
              );
              const isSynced = cloudIdSet.has(p.id);
              return (
                <div
                  key={p.id}
                  className={`rounded-2xl bg-white/90 border border-purple-100 p-3.5 flex items-center gap-3 ${
                    p.active === false ? 'opacity-60' : ''
                  }`}
                >
                  <AppLogo
                    slug={p.slug}
                    name={p.name}
                    brandColor={p.brandColor}
                    textColor={p.textColor}
                    initials={p.initials}
                    simpleIconKey={p.simpleIconKey}
                    size="sm"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-sm font-bold text-[#2b2540] truncate">
                      {p.name}
                      {p.active === false && ' (Disembunyikan)'}
                    </h3>
                    <p className="text-[11px] font-semibold text-[#6c6384] truncate">
                      {cat ? `${cat.emoji} ${cat.name}` : p.categoryId} · mulai{' '}
                      {Number.isFinite(lowest) ? formatRupiah(lowest) : 'Rp0'}
                      {isSynced ? ' · ☁️ Live' : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEditProduct(p)}
                      className="btn-bounce h-8 px-2.5 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-bold inline-flex items-center gap-1"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    {confirmDeleteId === p.id ? (
                      <button
                        type="button"
                        onClick={() => handleDeleteProduct(p.id)}
                        className="btn-bounce h-8 px-2.5 rounded-lg bg-rose-600 text-white text-xs font-bold"
                      >
                        Hapus
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(p.id)}
                        aria-label={`Hapus ${p.name}`}
                        className="btn-bounce h-8 px-2 rounded-lg bg-rose-50 text-rose-700"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
