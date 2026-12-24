import { useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import {
  getPaymentMethod,
  getWhatsAppAdmin,
  isPlaceholderValue,
  PAYMENT_METHODS,
  STORE_CONFIG,
  type WhatsAppAdminId,
} from '../config/store';
import type { CartItem, PaymentMethodId } from '../types';
import {
  buildOrderMessage,
  buildWhatsAppAskUrl,
  buildWhatsAppOrderUrl,
  copyToClipboard,
  formatRupiah,
  getCartTotal,
  getItemLineTotal,
  getItemUnitTotal,
} from '../utils/format';
import { AppLogo, BrandSocialIcon } from './AppLogo';

interface CartViewProps {
  items: CartItem[];
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onClearCart: () => void;
  onOpenCatalog: () => void;
  onNotify: (msg: string) => void;
}

export function CartView({
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onOpenCatalog,
  onNotify,
}: CartViewProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deviceBrand, setDeviceBrand] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentId, setPaymentId] = useState<PaymentMethodId | ''>('');
  const [selectedAdminId, setSelectedAdminId] = useState<WhatsAppAdminId>('aleya');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);
  const [copiedRecap, setCopiedRecap] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [qrisImgFailed, setQrisImgFailed] = useState(false);

  const total = getCartTotal(items);
  const selectedPayment = getPaymentMethod(paymentId);
  const selectedAdmin = getWhatsAppAdmin(selectedAdminId);

  const hasAccountNumber =
    selectedPayment && !isPlaceholderValue(selectedPayment.accountNumber);
  const hasAccountName =
    selectedPayment && !isPlaceholderValue(selectedPayment.accountName);
  const hasBankName =
    selectedPayment && !isPlaceholderValue(selectedPayment.bankName);
  const hasQrisImage =
    selectedPayment?.id === 'qris' &&
    !isPlaceholderValue(selectedPayment.qrisImage) &&
    !qrisImgFailed;

  const isPaymentConfigured = Boolean(hasAccountNumber || hasQrisImage);

  const validateOrder = (): boolean => {
    if (items.length === 0) {
      setValidationError('Keranjang masih kosong nih. Pilih aplikasi dulu ya!');
      return false;
    }
    if (!customerName.trim()) {
      setValidationError('Nama / Username X wajib diisi dulu ya.');
      return false;
    }
    if (!customerPhone.trim()) {
      setValidationError('Nomor WhatsApp wajib diisi dulu ya.');
      return false;
    }
    if (!deviceBrand.trim()) {
      setValidationError('Merk device wajib diisi dulu ya.');
      return false;
    }
    if (!location.trim()) {
      setValidationError('Lokasi wajib diisi dulu ya.');
      return false;
    }
    if (!selectedPayment) {
      setValidationError('Pilih metode pembayaran dulu ya.');
      return false;
    }
    setValidationError(null);
    return true;
  };

  const getOrderMessage = () =>
    buildOrderMessage({
      items,
      customerName,
      customerPhone,
      deviceBrand,
      location,
      paymentLabel: selectedPayment?.label ?? '-',
      notes,
      adminId: selectedAdminId,
    });

  const isReadyToOrder =
    items.length > 0 &&
    customerName.trim().length > 0 &&
    customerPhone.trim().length > 0 &&
    deviceBrand.trim().length > 0 &&
    location.trim().length > 0 &&
    Boolean(selectedPayment);

  const waHref = isReadyToOrder
    ? buildWhatsAppOrderUrl(getOrderMessage(), selectedAdminId)
    : '#';

  const handleCopyRecap = async () => {
    if (!validateOrder()) return;
    const ok = await copyToClipboard(getOrderMessage());
    if (ok) {
      setCopiedRecap(true);
      onNotify('Rekap pesanan berhasil disalin!');
      window.setTimeout(() => setCopiedRecap(false), 2000);
    } else {
      onNotify('Gagal menyalin, coba blok teks manual ya.');
    }
  };

  const handleCopyAccount = async () => {
    if (!selectedPayment || !hasAccountNumber) return;
    const ok = await copyToClipboard(selectedPayment.accountNumber);
    if (ok) {
      setCopiedAccount(true);
      onNotify(`Nomor ${selectedPayment.label} berhasil disalin!`);
      window.setTimeout(() => setCopiedAccount(false), 2000);
    }
  };

  if (items.length === 0) {
    return (
      <div className="animate-page-enter space-y-5">
        <div className="glow-card rounded-[28px] p-8 sm:p-10 text-center space-y-4">
          <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-tr from-[#dff1ff] via-[#ffe4f2] to-[#fff5cc] flex items-center justify-center shadow-sm animate-float">
            <ShoppingBag className="w-8 h-8 text-[#7c3aed]" />
          </div>
          <div className="space-y-1.5">
            <h1 className="font-display glow-title text-2xl font-bold text-[#2b2540]">
              Keranjang masih kosong
            </h1>
            <p className="text-sm text-[#5a5270] max-w-sm mx-auto">
              Yuk pilih aplikasi premium favoritmu di katalog — tinggal klik paket, otomatis masuk sini!
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenCatalog}
            className="glow-btn-primary btn-bounce inline-flex items-center justify-center h-12 px-6 rounded-2xl font-display font-semibold text-sm"
          >
            Lihat Katalog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-page-enter space-y-5">
      {/* Cart Items Header + List */}
      <section className="glow-card rounded-[26px] p-4 sm:p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="font-display glow-title text-xl sm:text-2xl font-bold text-[#2b2540]">
              Keranjang Kamu
            </h1>
            <p className="text-xs font-semibold text-[#6c6384]">
              {items.reduce((sum, i) => sum + i.quantity, 0)} item siap dipesan
            </p>
          </div>

          {!confirmClear ? (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="btn-bounce inline-flex items-center gap-1.5 h-9 px-3 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold border border-rose-200/70"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Kosongkan</span>
            </button>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onClearCart();
                  setConfirmClear(false);
                }}
                className="btn-bounce h-9 px-3 rounded-xl bg-rose-600 text-white text-xs font-bold"
              >
                Ya, hapus
              </button>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="btn-bounce h-9 px-3 rounded-xl bg-white border border-purple-200 text-[#4b3f6b] text-xs font-bold"
              >
                Batal
              </button>
            </div>
          )}
        </div>

        <ul className="divide-y divide-purple-100/80">
          {items.map((item) => {
            const unitTotal = getItemUnitTotal(item);
            const lineTotal = getItemLineTotal(item);
            return (
              <li key={item.cartKey} className="py-3.5 first:pt-1 last:pb-1">
                <div className="flex items-start gap-3">
                  <AppLogo
                    slug={item.productSlug}
                    name={item.productName}
                    brandColor={item.brandColor}
                    textColor={item.textColor}
                    initials={item.initials}
                    simpleIconKey={item.simpleIconKey}
                    size="sm"
                  />

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="font-display text-sm sm:text-[15px] font-bold text-[#2b2540] leading-snug">
                        {item.productName}
                      </h2>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartKey)}
                        aria-label={`Hapus ${item.productName}`}
                        className="btn-bounce p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-xs font-semibold text-[#5a5270]">
                      {item.planName} · {item.duration}
                    </p>

                    {item.addons.length > 0 && (
                      <p className="text-[11px] font-semibold text-[#7c3aed] mt-0.5">
                        + {item.addons.map((a) => `${a.name} (${formatRupiah(a.price)})`).join(', ')}
                      </p>
                    )}

                    <div className="mt-2.5 flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-1.5 rounded-xl bg-[#f5f1ff] p-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, -1)}
                          aria-label={`Kurangi ${item.productName}`}
                          className="btn-bounce w-8 h-8 rounded-lg bg-white text-[#2b2540] shadow-xs flex items-center justify-center"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="tabular-nums w-7 text-center font-display text-sm font-bold text-[#2b2540]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, 1)}
                          aria-label={`Tambah ${item.productName}`}
                          className="btn-bounce w-8 h-8 rounded-lg bg-white text-[#2b2540] shadow-xs flex items-center justify-center"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="tabular-nums font-display text-sm sm:text-base font-bold text-[#2b2540]">
                          {formatRupiah(lineTotal)}
                        </p>
                        {item.quantity > 1 && (
                          <p className="tabular-nums text-[11px] text-[#7c7296]">
                            {formatRupiah(unitTotal)} / item
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="pt-3 border-t border-purple-200/70 flex items-center justify-between gap-2">
          <span className="font-display text-sm sm:text-base font-bold text-[#4b3f6b]">
            Total Pembayaran
          </span>
          <span className="tabular-nums font-display text-xl sm:text-2xl font-bold text-[#6d28d9]">
            {formatRupiah(total)}
          </span>
        </div>
      </section>

      {/* Checkout Form */}
      <section className="glow-card rounded-[26px] p-4 sm:p-5 space-y-4">
        <h2 className="font-display text-lg font-bold text-[#2b2540]">
          Data Pemesan & Pembayaran
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <label className="block space-y-1">
            <span className="text-xs font-bold text-[#4b3f6b]">
              Nama / Username X <span className="text-rose-500">*</span>
            </span>
            <input
              type="text"
              value={customerName}
              onChange={(e) => {
                setCustomerName(e.target.value);
                if (validationError) setValidationError(null);
              }}
              placeholder="Contoh: Dinda / @dinda"
              className="w-full h-11 px-3.5 rounded-2xl bg-white/95 border border-purple-200/80 text-sm font-semibold text-[#2b2540] placeholder:text-[#988eb0] focus:outline-none focus:ring-2 focus:ring-purple-300"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-bold text-[#4b3f6b]">
              No. WhatsApp <span className="text-rose-500">*</span>
            </span>
            <input
              type="tel"
              value={customerPhone}
              onChange={(e) => {
                setCustomerPhone(e.target.value);
                if (validationError) setValidationError(null);
              }}
              placeholder="Contoh: 0812xxxxxxxx"
              className="w-full h-11 px-3.5 rounded-2xl bg-white/95 border border-purple-200/80 text-sm font-semibold text-[#2b2540] placeholder:text-[#988eb0] focus:outline-none focus:ring-2 focus:ring-purple-300"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-bold text-[#4b3f6b]">
              Merk Device <span className="text-rose-500">*</span>
            </span>
            <input
              type="text"
              value={deviceBrand}
              onChange={(e) => {
                setDeviceBrand(e.target.value);
                if (validationError) setValidationError(null);
              }}
              placeholder="Contoh: iPhone 13 / Samsung A54"
              className="w-full h-11 px-3.5 rounded-2xl bg-white/95 border border-purple-200/80 text-sm font-semibold text-[#2b2540] placeholder:text-[#988eb0] focus:outline-none focus:ring-2 focus:ring-purple-300"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-bold text-[#4b3f6b]">
              Lokasi <span className="text-rose-500">*</span>
            </span>
            <input
              type="text"
              value={location}
              onChange={(e) => {
                setLocation(e.target.value);
                if (validationError) setValidationError(null);
              }}
              placeholder="Contoh: Jakarta / Bandung"
              className="w-full h-11 px-3.5 rounded-2xl bg-white/95 border border-purple-200/80 text-sm font-semibold text-[#2b2540] placeholder:text-[#988eb0] focus:outline-none focus:ring-2 focus:ring-purple-300"
            />
          </label>
        </div>

        <label className="block space-y-1">
          <span className="text-xs font-bold text-[#4b3f6b]">
            Catatan (opsional)
          </span>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={2}
            placeholder="Contoh: akun email fresh / mau tanya garansi dulu"
            className="w-full px-3.5 py-2.5 rounded-2xl bg-white/95 border border-purple-200/80 text-sm font-semibold text-[#2b2540] placeholder:text-[#988eb0] focus:outline-none focus:ring-2 focus:ring-purple-300 resize-none"
          />
        </label>

        {/* Payment Methods */}
        <div className="space-y-2">
          <span className="block text-xs font-bold text-[#4b3f6b]">
            Metode Pembayaran <span className="text-rose-500">*</span>
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {PAYMENT_METHODS.map((pm) => {
              const selected = paymentId === pm.id;
              return (
                <button
                  key={pm.id}
                  type="button"
                  onClick={() => {
                    setPaymentId(pm.id);
                    setQrisImgFailed(false);
                    if (validationError) setValidationError(null);
                  }}
                  aria-pressed={selected}
                  className={`btn-bounce min-h-[44px] px-3 py-2 rounded-2xl text-xs sm:text-sm font-bold border transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500 ${
                    selected
                      ? 'glow-tab-active border-purple-300 text-[#2b2540]'
                      : 'bg-white border-purple-100 text-[#5a5270] hover:border-purple-200'
                  }`}
                >
                  {pm.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Payment Info Box */}
        {selectedPayment && (
          <div className="rounded-2xl bg-[#f7f4ff] border border-purple-200/70 p-4 space-y-2.5">
            <p className="font-display text-sm font-bold text-[#2b2540]">
              Info Pembayaran · {selectedPayment.label}
            </p>

            {!isPaymentConfigured ? (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <p className="text-sm font-semibold text-[#5a5270]">
                  Tanyakan ke admin via WhatsApp
                </p>
                <a
                  href={buildWhatsAppAskUrl(
                    `Halo kak ${selectedAdmin.name}! Boleh minta info pembayaran ${selectedPayment.label}?`,
                    selectedAdminId
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-bounce inline-flex items-center justify-center gap-1.5 h-9 px-3.5 rounded-xl bg-emerald-600 text-white text-xs font-bold whitespace-nowrap"
                >
                  <BrandSocialIcon name="whatsapp" className="w-3.5 h-3.5" />
                  <span>Tanya Info</span>
                </a>
              </div>
            ) : (
              <div className="space-y-2.5">
                {hasQrisImage && selectedPayment.qrisImage && (
                  <div className="bg-white rounded-xl p-2 inline-block border border-purple-100">
                    <img
                      src={selectedPayment.qrisImage}
                      alt={`QRIS ${STORE_CONFIG.name}`}
                      referrerPolicy="no-referrer"
                      onError={() => setQrisImgFailed(true)}
                      className="w-48 h-48 object-contain"
                    />
                  </div>
                )}

                {hasBankName && (
                  <p className="text-xs font-bold text-[#6c6384]">
                    Bank: <span className="text-[#2b2540]">{selectedPayment.bankName}</span>
                  </p>
                )}

                {hasAccountNumber && (
                  <div className="flex items-center justify-between gap-2 flex-wrap bg-white rounded-xl border border-purple-100 px-3.5 py-2.5">
                    <div className="min-w-0">
                      <p className="tabular-nums font-display text-base font-bold text-[#2b2540] break-all">
                        {selectedPayment.accountNumber}
                      </p>
                      {hasAccountName && (
                        <p className="text-xs font-semibold text-[#6c6384]">
                          a.n. {selectedPayment.accountName}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyAccount}
                      className="btn-bounce inline-flex items-center gap-1.5 h-9 px-3 rounded-xl bg-purple-100 hover:bg-purple-200 text-[#4c1d95] text-xs font-bold whitespace-nowrap"
                    >
                      {copiedAccount ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Disalin</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Salin Nomor</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Inline Validation Error */}
        {validationError && (
          <div
            role="alert"
            className="rounded-2xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 flex items-center gap-2 text-xs sm:text-sm font-bold text-rose-700"
          >
            <AlertCircle className="w-4.5 h-4.5 shrink-0" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Pilih Admin WhatsApp */}
        <div className="space-y-2 pt-1">
          <p className="text-xs font-bold text-[#4b3f6b]">
            Kirim Order ke Admin WhatsApp
          </p>
          <div className="grid grid-cols-2 gap-2">
            {STORE_CONFIG.whatsappAdmins.map((admin) => {
              const active = selectedAdminId === admin.id;
              return (
                <button
                  key={admin.id}
                  type="button"
                  onClick={() => setSelectedAdminId(admin.id)}
                  className={`btn-bounce rounded-2xl px-3.5 py-2.5 text-left border transition-colors ${
                    active
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-950 shadow-sm'
                      : 'bg-white border-purple-200/80 text-[#4b3f6b] hover:bg-emerald-50/40'
                  }`}
                >
                  <p className="font-display text-sm font-bold leading-tight">
                    {admin.name}
                  </p>
                  <p className="tabular-nums text-[11px] font-semibold opacity-80">
                    {admin.display}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
          {isReadyToOrder ? (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-btn-whatsapp btn-bounce flex-1 h-12 px-5 rounded-2xl font-display font-bold text-sm sm:text-[15px] inline-flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
            >
              <BrandSocialIcon name="whatsapp" className="w-5 h-5 shrink-0" />
              <span>Order ke WA {selectedAdmin.name}</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={validateOrder}
              className="glow-btn-whatsapp btn-bounce flex-1 h-12 px-5 rounded-2xl font-display font-bold text-sm sm:text-[15px] inline-flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
            >
              <BrandSocialIcon name="whatsapp" className="w-5 h-5 shrink-0" />
              <span>Order ke WA {selectedAdmin.name}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleCopyRecap}
            className="btn-bounce h-12 px-5 rounded-2xl bg-white border border-purple-200 hover:bg-purple-50 text-[#2b2540] font-display font-bold text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500"
          >
            {copiedRecap ? (
              <>
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Rekap Disalin</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-[#7c3aed]" />
                <span>Salin Rekap</span>
              </>
            )}
          </button>
        </div>
      </section>
    </div>
  );
}
