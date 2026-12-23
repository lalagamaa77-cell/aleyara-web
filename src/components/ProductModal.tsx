import { useEffect, useState } from 'react';
import {
  Check,
  Info,
  Minus,
  Pencil,
  Plus,
  Save,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  getFriendlyFirestoreMessage,
  logFirestoreError,
  OperationType,
} from '../lib/firebase';
import type { ProductAddon, ProductItem, ProductPlan } from '../types';
import { formatRupiah } from '../utils/format';
import { makeLocalId, saveProductRealtime } from '../utils/productSync';
import { AppLogo } from './AppLogo';

interface ProductModalProps {
  product: ProductItem | null;
  isAdmin?: boolean;
  existsInCloud?: boolean;
  onClose: () => void;
  onNotify?: (msg: string) => void;
  onAddToCart: (payload: {
    product: ProductItem;
    planName: string;
    duration: string;
    unitPrice: number;
    addons: ProductAddon[];
    quantity: number;
  }) => void;
}

export function ProductModal({
  product,
  isAdmin = false,
  existsInCloud = false,
  onClose,
  onNotify,
  onAddToCart,
}: ProductModalProps) {
  const [selectedPlanId, setSelectedPlanId] = useState<string>('');
  const [selectedOptionId, setSelectedOptionId] = useState<string>('');
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [quantity, setQuantity] = useState<number>(1);

  // Admin inline quick-edit mode
  const [editMode, setEditMode] = useState(false);
  const [draftPlans, setDraftPlans] = useState<ProductPlan[]>([]);
  const [draftAddons, setDraftAddons] = useState<ProductAddon[]>([]);
  const [draftActive, setDraftActive] = useState(true);
  const [savingEdit, setSavingEdit] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

  useEffect(() => {
    if (!product) return;
    const firstPlan = product.plans[0];
    setSelectedPlanId(firstPlan?.id ?? '');
    setSelectedOptionId(firstPlan?.options[0]?.id ?? '');
    setSelectedAddonIds([]);
    setQuantity(1);
    setEditMode(false);
    setEditError(null);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [product, onClose]);

  if (!product) return null;

  const activePlan =
    product.plans.find((p) => p.id === selectedPlanId) ?? product.plans[0];
  const activeOption =
    activePlan?.options.find((o) => o.id === selectedOptionId) ??
    activePlan?.options[0];
  const activeAddons = (product.addons ?? []).filter((a) =>
    selectedAddonIds.includes(a.id)
  );

  const addonsTotal = activeAddons.reduce((sum, a) => sum + a.price, 0);
  const unitWithAddons = (activeOption?.price ?? 0) + addonsTotal;
  const totalPrice = unitWithAddons * quantity;

  const handleSelectPlan = (planId: string) => {
    setSelectedPlanId(planId);
    const nextPlan = product.plans.find((p) => p.id === planId);
    setSelectedOptionId(nextPlan?.options[0]?.id ?? '');
  };

  const toggleAddon = (addonId: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(addonId)
        ? prev.filter((id) => id !== addonId)
        : [...prev, addonId]
    );
  };

  const handleSubmit = () => {
    if (!activePlan || !activeOption) return;
    onAddToCart({
      product,
      planName: activePlan.name,
      duration: activeOption.duration,
      unitPrice: activeOption.price,
      addons: activeAddons,
      quantity,
    });
    onClose();
  };

  const startEditMode = () => {
    setDraftPlans(
      product.plans.map((pl) => ({
        id: pl.id || makeLocalId('plan'),
        name: pl.name,
        options: pl.options.map((o) => ({ ...o, id: o.id || makeLocalId('opt') })),
      }))
    );
    setDraftAddons(
      (product.addons ?? []).map((a) => ({
        ...a,
        id: a.id || makeLocalId('addon'),
      }))
    );
    setDraftActive(product.active !== false);
    setEditError(null);
    setEditMode(true);
  };

  const handleSaveInlineEdit = async () => {
    setSavingEdit(true);
    setEditError(null);
    try {
      await saveProductRealtime({
        docId: product.id,
        existsInCloud,
        data: {
          slug: product.slug,
          name: product.name,
          categoryId: product.categoryId,
          brandColor: product.brandColor,
          textColor: product.textColor,
          initials: product.initials,
          simpleIconKey: product.simpleIconKey,
          plans: draftPlans,
          addons: draftAddons,
          notes: product.notes,
          sortOrder: product.sortOrder,
          active: draftActive,
        },
      });
      setEditMode(false);
      onNotify?.(`Harga ${product.name} berhasil disimpan permanen!`);
    } catch (error) {
      logFirestoreError(error, OperationType.WRITE, `products/${product.id}`);
      const msg =
        error instanceof Error &&
        !error.message.includes('PERMISSION_DENIED') &&
        !error.message.includes('Firebase')
          ? error.message
          : getFriendlyFirestoreMessage(error);
      setEditError(msg);
    } finally {
      setSavingEdit(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="animate-fade-backdrop absolute inset-0 bg-[#2b2540]/45 backdrop-blur-sm"
      />

      {/* Modal / Bottom Sheet */}
      <div className="animate-modal-pop relative z-10 w-full sm:max-w-lg max-h-[90dvh] flex flex-col rounded-t-[28px] sm:rounded-[28px] bg-white/95 backdrop-blur-xl border border-white shadow-[0_24px_60px_-12px_rgba(43,37,64,0.35)] overflow-hidden">
        {/* Grab handle on mobile */}
        <div className="sm:hidden pt-2.5 pb-1 flex justify-center">
          <div className="w-10 h-1.5 rounded-full bg-purple-200" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between gap-2 px-5 py-3.5 border-b border-purple-100/80">
          <div className="flex items-center gap-3 min-w-0">
            <AppLogo
              slug={product.slug}
              name={product.name}
              brandColor={product.brandColor}
              textColor={product.textColor}
              initials={product.initials}
              simpleIconKey={product.simpleIconKey}
              size="md"
            />
            <div className="min-w-0">
              <h2
                id="product-modal-title"
                className="font-display text-lg font-bold text-[#2b2540] leading-tight truncate"
              >
                {product.name}
              </h2>
              <p className="text-xs font-semibold text-[#6c6384]">
                {editMode
                  ? 'Mode Edit Harga Real-Time (Admin)'
                  : 'Pilih tipe paket & durasi'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {isAdmin && !editMode && (
              <button
                type="button"
                onClick={startEditMode}
                className="btn-bounce inline-flex items-center gap-1 h-9 px-3 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-bold border border-sky-200 whitespace-nowrap"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Edit Harga</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup popup"
              className="btn-bounce w-9 h-9 rounded-full bg-purple-50 hover:bg-purple-100 text-[#4b3f6b] flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* ===== ADMIN INLINE QUICK-EDIT BODY ===== */}
        {editMode ? (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {editError && (
                <div
                  role="alert"
                  className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-bold text-rose-700"
                >
                  {editError}
                </div>
              )}

              <label className="flex items-center gap-2 text-xs font-bold text-[#4b3f6b]">
                <input
                  type="checkbox"
                  checked={draftActive}
                  onChange={(e) => setDraftActive(e.target.checked)}
                  className="w-4 h-4 accent-purple-600"
                />
                Tampilkan aplikasi ini di katalog customer
              </label>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-[#2b2540]">
                    Tipe Paket & Harga (Rp)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setDraftPlans((prev) => [
                        ...prev,
                        {
                          id: makeLocalId('plan'),
                          name: 'Paket Baru',
                          options: [
                            { id: makeLocalId('opt'), duration: '1bln', price: 0 },
                          ],
                        },
                      ])
                    }
                    className="btn-bounce inline-flex items-center gap-1 h-8 px-2.5 rounded-xl bg-purple-100 text-[#4c1d95] text-xs font-bold"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Tipe
                  </button>
                </div>

                {draftPlans.map((plan, pIdx) => (
                  <div
                    key={plan.id}
                    className="rounded-2xl bg-[#fbf9ff] border border-purple-200/80 p-3 space-y-2"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        value={plan.name}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDraftPlans((prev) =>
                            prev.map((pl, idx) =>
                              idx === pIdx ? { ...pl, name: val } : pl
                            )
                          );
                        }}
                        placeholder="Nama tipe paket"
                        className="flex-1 h-9 px-3 rounded-xl bg-white border border-purple-200 text-xs font-bold"
                      />
                      {draftPlans.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setDraftPlans((prev) =>
                              prev.filter((_, idx) => idx !== pIdx)
                            )
                          }
                          aria-label="Hapus tipe"
                          className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      {plan.options.map((opt, oIdx) => (
                        <div
                          key={opt.id}
                          className="grid grid-cols-12 gap-1.5 items-center"
                        >
                          <input
                            value={opt.duration}
                            onChange={(e) => {
                              const val = e.target.value;
                              setDraftPlans((prev) =>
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
                            placeholder="Durasi"
                            className="col-span-5 h-9 px-2.5 rounded-lg bg-white border border-purple-200 text-xs font-semibold"
                          />
                          <input
                            type="number"
                            min={0}
                            value={opt.price}
                            onChange={(e) => {
                              const val = Number(e.target.value) || 0;
                              setDraftPlans((prev) =>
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
                            placeholder="Harga Rp"
                            className="col-span-5 h-9 px-2.5 rounded-lg bg-white border border-purple-200 text-xs font-bold text-[#6d28d9] tabular-nums"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setDraftPlans((prev) =>
                                prev.map((pl, idx) =>
                                  idx === pIdx
                                    ? {
                                        ...pl,
                                        options: pl.options.filter(
                                          (_, j) => j !== oIdx
                                        ),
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
                          setDraftPlans((prev) =>
                            prev.map((pl, idx) =>
                              idx === pIdx
                                ? {
                                    ...pl,
                                    options: [
                                      ...pl.options,
                                      {
                                        id: makeLocalId('opt'),
                                        duration: '',
                                        price: 0,
                                      },
                                    ],
                                  }
                                : pl
                            )
                          )
                        }
                        className="text-xs font-bold text-[#6d28d9] hover:underline pt-0.5"
                      >
                        + Tambah Durasi
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {draftAddons.length > 0 && (
                <div className="space-y-2">
                  <span className="font-display text-sm font-bold text-[#2b2540]">
                    Opsi Tambahan
                  </span>
                  {draftAddons.map((addon, idx) => (
                    <div
                      key={addon.id}
                      className="grid grid-cols-12 gap-1.5 items-center"
                    >
                      <input
                        value={addon.name}
                        onChange={(e) => {
                          const val = e.target.value;
                          setDraftAddons((prev) =>
                            prev.map((a, i) =>
                              i === idx ? { ...a, name: val } : a
                            )
                          );
                        }}
                        className="col-span-6 h-9 px-2.5 rounded-lg bg-white border border-purple-200 text-xs font-semibold"
                      />
                      <input
                        type="number"
                        min={0}
                        value={addon.price}
                        onChange={(e) => {
                          const val = Number(e.target.value) || 0;
                          setDraftAddons((prev) =>
                            prev.map((a, i) =>
                              i === idx ? { ...a, price: val } : a
                            )
                          );
                        }}
                        className="col-span-4 h-9 px-2.5 rounded-lg bg-white border border-purple-200 text-xs font-bold tabular-nums"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setDraftAddons((prev) =>
                            prev.filter((_, i) => i !== idx)
                          )
                        }
                        className="col-span-2 h-9 flex items-center justify-center rounded-lg text-rose-500 hover:bg-rose-50"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="px-5 pt-3 pb-safe sm:pb-4 border-t border-purple-100/80 bg-white/95 flex gap-2">
              <button
                type="button"
                disabled={savingEdit}
                onClick={handleSaveInlineEdit}
                className="glow-btn-primary btn-bounce flex-1 h-12 rounded-2xl font-display font-bold text-sm flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>
                  {savingEdit ? 'Menyimpan...' : 'Simpan Permanen'}
                </span>
              </button>
              <button
                type="button"
                disabled={savingEdit}
                onClick={() => setEditMode(false)}
                className="btn-bounce h-12 px-4 rounded-2xl bg-white border border-purple-200 text-xs font-bold text-[#4b3f6b]"
              >
                Batal
              </button>
            </div>
          </>
        ) : (
          /* ===== CUSTOMER ORDER BODY ===== */
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
              {/* App Notes */}
              {product.notes && product.notes.length > 0 && (
                <div className="rounded-2xl bg-[#fff8d9] border border-[#f5dfa0] px-3.5 py-2.5 flex items-start gap-2.5 text-xs leading-relaxed text-[#5c4605]">
                  <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
                  <div className="space-y-1">
                    {product.notes.map((n, i) => (
                      <p key={i}>{n}</p>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 1: Tipe Paket */}
              <div className="space-y-2.5">
                <p className="font-display text-sm font-bold text-[#2b2540]">
                  1. Pilih Tipe Paket
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.plans.map((plan) => {
                    const isSelected = plan.id === activePlan?.id;
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => handleSelectPlan(plan.id)}
                        className={`btn-bounce min-h-[42px] px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold border transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500 ${
                          isSelected
                            ? 'glow-tab-active border-purple-300 text-[#2b2540]'
                            : 'bg-[#f8f6ff] border-purple-100 text-[#5a5270] hover:border-purple-200'
                        }`}
                      >
                        {plan.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Durasi */}
              {activePlan && (
                <div className="space-y-2.5">
                  <p className="font-display text-sm font-bold text-[#2b2540]">
                    2. Pilih Durasi
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {activePlan.options.map((opt) => {
                      const isSelected = opt.id === activeOption?.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSelectedOptionId(opt.id)}
                          className={`btn-bounce text-left rounded-2xl border p-3 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500 ${
                            isSelected
                              ? 'glow-tab-active border-pink-300 text-[#2b2540]'
                              : 'bg-white border-purple-100 text-[#4b4363] hover:border-pink-200'
                          }`}
                        >
                          <div className="text-xs font-bold leading-snug">
                            {opt.duration}
                          </div>
                          <div className="tabular-nums font-display text-base font-bold text-[#6d28d9] mt-0.5">
                            {formatRupiah(opt.price)}
                          </div>
                          {opt.note && (
                            <div className="text-[11px] text-[#6c6384] mt-0.5 leading-tight">
                              {opt.note}
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Optional Add-ons */}
              {product.addons && product.addons.length > 0 && (
                <div className="space-y-2.5">
                  <p className="font-display text-sm font-bold text-[#2b2540]">
                    Opsi Tambahan (opsional)
                  </p>
                  <div className="space-y-2">
                    {product.addons.map((addon) => {
                      const checked = selectedAddonIds.includes(addon.id);
                      return (
                        <button
                          key={addon.id}
                          type="button"
                          onClick={() => toggleAddon(addon.id)}
                          aria-pressed={checked}
                          className={`btn-bounce w-full flex items-center justify-between gap-3 rounded-2xl border px-3.5 py-2.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500 ${
                            checked
                              ? 'bg-[#eff8ff] border-sky-300 text-[#2b2540]'
                              : 'bg-white border-purple-100 text-[#4b4363] hover:border-sky-200'
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <span
                              className={`w-5 h-5 rounded-md flex items-center justify-center border ${
                                checked
                                  ? 'bg-[#7c3aed] border-[#7c3aed] text-white'
                                  : 'border-purple-200 bg-white'
                              }`}
                            >
                              {checked && <Check className="w-3.5 h-3.5" />}
                            </span>
                            <span className="text-sm font-bold">{addon.name}</span>
                          </span>
                          <span className="tabular-nums text-xs font-bold text-[#6d28d9]">
                            +{formatRupiah(addon.price)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Quantity Stepper */}
              <div className="flex items-center justify-between gap-4 pt-1">
                <span className="font-display text-sm font-bold text-[#2b2540]">
                  Jumlah
                </span>
                <div className="flex items-center gap-2 rounded-2xl bg-[#f5f1ff] p-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Kurangi jumlah"
                    className="btn-bounce w-10 h-10 rounded-xl bg-white text-[#2b2540] shadow-sm flex items-center justify-center focus-visible:outline-2 focus-visible:outline-purple-500"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="tabular-nums w-9 text-center font-display text-base font-bold text-[#2b2540]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(99, q + 1))}
                    aria-label="Tambah jumlah"
                    className="btn-bounce w-10 h-10 rounded-xl bg-white text-[#2b2540] shadow-sm flex items-center justify-center focus-visible:outline-2 focus-visible:outline-purple-500"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Sticky Footer Price + Add to Cart */}
            <div className="px-5 pt-3.5 pb-safe sm:pb-4 border-t border-purple-100/80 bg-white/95">
              <div className="flex items-center justify-between gap-3 mb-3">
                <div>
                  <p className="text-[11px] font-bold text-[#6c6384]">
                    Total Harga
                  </p>
                  <p className="tabular-nums font-display text-xl font-bold text-[#2b2540] leading-tight">
                    {formatRupiah(totalPrice)}
                  </p>
                </div>
                <div className="text-right text-xs text-[#6c6384] max-w-[55%]">
                  <p className="font-bold text-[#4b3f6b] truncate">
                    {activePlan?.name}
                  </p>
                  <p className="truncate">{activeOption?.duration}</p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                className="glow-btn-primary btn-bounce w-full h-12 rounded-2xl font-display font-bold text-sm sm:text-[15px] flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
              >
                <ShoppingBag className="w-4.5 h-4.5" />
                <span>Masukkan Keranjang</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
