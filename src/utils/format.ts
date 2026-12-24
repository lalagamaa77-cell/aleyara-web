import { getWhatsAppAdmin, type WhatsAppAdminId } from '../config/store';
import type { CartItem } from '../types';

export function formatRupiah(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.round(amount) : 0;
  return 'Rp' + safeAmount.toLocaleString('id-ID');
}

export function getItemUnitTotal(item: CartItem): number {
  const addonsSum = item.addons.reduce((sum, addon) => sum + addon.price, 0);
  return item.unitPrice + addonsSum;
}

export function getItemLineTotal(item: CartItem): number {
  return getItemUnitTotal(item) * item.quantity;
}

export function getCartTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + getItemLineTotal(item), 0);
}

export function getCartCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function buildOrderMessage(params: {
  items: CartItem[];
  customerName: string;
  customerPhone: string;
  deviceBrand: string;
  location: string;
  paymentLabel: string;
  notes: string;
  adminId?: WhatsAppAdminId;
}): string {
  const {
    items,
    customerName,
    customerPhone,
    deviceBrand,
    location,
    paymentLabel,
    notes,
    adminId,
  } = params;

  const admin = getWhatsAppAdmin(adminId);

  const lines = items.map((item, idx) => {
    const addonSuffix =
      item.addons.length > 0
        ? ` (+ ${item.addons.map((a) => `${a.name} ${formatRupiah(a.price)}`).join(', ')})`
        : '';
    return `${idx + 1}. ${item.productName} - ${item.planName} - ${item.duration}${addonSuffix} x${item.quantity} = ${formatRupiah(
      getItemLineTotal(item)
    )}`;
  });

  const total = getCartTotal(items);

  return [
    `Halo kak ${admin.name}! Aku mau order:`,
    ...lines,
    `Total: ${formatRupiah(total)}`,
    `Nama / Username X: ${customerName.trim()}`,
    `No. WA: ${customerPhone.trim()}`,
    `Merk Device: ${deviceBrand.trim()}`,
    `Lokasi: ${location.trim()}`,
    `Pembayaran: ${paymentLabel}`,
    `Catatan: ${notes.trim() || '-'}`,
    'Boleh minta info pembayarannya, kak?',
  ].join('\n');
}

export function buildWhatsAppOrderUrl(
  message: string,
  adminId?: WhatsAppAdminId
): string {
  const admin = getWhatsAppAdmin(adminId);
  return `${admin.baseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppAskUrl(
  customText?: string,
  adminId?: WhatsAppAdminId
): string {
  const admin = getWhatsAppAdmin(adminId);
  const text =
    customText ??
    `Halo kak ${admin.name}! Aku mau tanya stok & info aplikasi premium dulu ya.`;
  return `${admin.baseUrl}?text=${encodeURIComponent(text)}`;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

const CART_STORAGE_KEY = 'aleyara_store_cart_v1';

export function loadCartFromStorage(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        Boolean(item) &&
        typeof item.cartKey === 'string' &&
        typeof item.productName === 'string' &&
        typeof item.unitPrice === 'number' &&
        typeof item.quantity === 'number' &&
        item.quantity > 0 &&
        Array.isArray(item.addons)
    );
  } catch {
    return [];
  }
}

export function saveCartToStorage(items: CartItem[]): void {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}
