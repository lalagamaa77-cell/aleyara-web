import type { PaymentMethodConfig, PaymentMethodId } from '../types';

export const STORE_CONFIG = {
  name: "ALEYARA'S STORE",
  tagline: 'Aplikasi Premium · Trusted & Ramah',
  logoUrl: '/assets/aistudio/IMG_0151_6e241039.jpeg',
  bannerUrl: '/assets/aistudio/IMG_0150_6ae2d7ca.jpeg',

  // Wording home bagian depan sesuai permintaan user
  headerWordingLines: [
    '𓄲  ◎ 𓈒 aloo kak . . need apa? ◍ 𓈃 ⊹ ˖ kedai mungiL ini buka untukmu! lengkap dan trusted ⊹ Ი ⑅',
  ],
  headerWordingHandle: '',
  headerWordingHandleUrl: '',

  openHours: {
    openHour: 8,
    closeHour: 24,
    timeZone: 'Asia/Jakarta',
    display: '08.00 – 24.00 WIB',
    note: 'Buka setiap hari (8 pagi – 12 malam)',
  },

  whatsappAdmins: [
    {
      id: 'aleya' as const,
      name: 'Aleya',
      display: '081226054879',
      intl: '6281226054879',
      baseUrl: 'https://wa.me/6281226054879',
    },
    {
      id: 'viko' as const,
      name: 'Viko',
      display: '083124096392',
      intl: '6283124096392',
      baseUrl: 'https://wa.me/6283124096392',
    },
  ],

  whatsappNumberDisplay: '081226054879',
  whatsappNumberIntl: '6281226054879',
  whatsappBaseUrl: 'https://wa.me/6281226054879',
  testiUrl: 'https://bit.ly/testibycustku',

  xAccounts: [
    { handle: '@aleypwa', url: 'https://x.com/aleypwa' },
    { handle: '@aleywra', url: 'https://x.com/aleywra' },
    { handle: '@aleyaraw', url: 'https://x.com/aleyaraw' },
  ],

  marqueeItems: [
    'Selamat datang di Aleyara’s Store!',
    'Jam buka 08.00 – 24.00 WIB (8 pagi – 12 malam)',
    'Trusted & ramah untuk semua customer',
    'Order / tanya stok ke WA Aleya 081226054879 atau Viko 083124096392',
    'Cek testimoni asli di bit.ly/testibycustku',
  ],

  highlights: [
    {
      title: 'Trusted & Aman',
      desc: 'Cek bukti & testimoni asli customer di bit.ly/testibycustku.',
    },
    {
      title: 'Respon Ramah',
      desc: 'Bingung pilih tipe akun? Chat admin Aleya atau Viko lewat WhatsApp.',
    },
    {
      title: 'Order Sat-Set',
      desc: 'Pilih paket, isi keranjang, rekap otomatis siap kirim ke WA.',
    },
  ],
} as const;

export type WhatsAppAdminId = (typeof STORE_CONFIG.whatsappAdmins)[number]['id'];

export function getWhatsAppAdmin(id?: WhatsAppAdminId) {
  return (
    STORE_CONFIG.whatsappAdmins.find((a) => a.id === id) ??
    STORE_CONFIG.whatsappAdmins[0]
  );
}

export function getStoreOpenStatus(now: Date = new Date()): {
  isOpen: boolean;
  label: string;
  hours: string;
} {
  try {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: STORE_CONFIG.openHours.timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    const parts = formatter.formatToParts(now);
    const hourRaw = Number(parts.find((p) => p.type === 'hour')?.value ?? '12');
    const hour = hourRaw === 24 ? 0 : hourRaw;
    const isOpen =
      hour >= STORE_CONFIG.openHours.openHour &&
      hour < STORE_CONFIG.openHours.closeHour;
    return {
      isOpen,
      label: isOpen ? 'Buka Sekarang' : 'Sedang Tutup',
      hours: STORE_CONFIG.openHours.display,
    };
  } catch {
    return {
      isOpen: true,
      label: 'Jam Operasional',
      hours: STORE_CONFIG.openHours.display,
    };
  }
}

// Data pembayaran: ganti teks "ISI DI SINI" dengan data aslimu.
// Selama masih kosong atau bertuliskan "ISI DI SINI", website otomatis
// menampilkan "Tanyakan ke admin via WhatsApp".
export const PAYMENT_METHODS: PaymentMethodConfig[] = [
  {
    id: 'qris',
    label: 'QRIS',
    shortLabel: 'QRIS',
    accountNumber: 'ISI DI SINI',
    accountName: 'ISI DI SINI',
    qrisImage: 'ISI DI SINI', // contoh: '/logos/qris.png'
  },
  {
    id: 'dana',
    label: 'DANA',
    shortLabel: 'DANA',
    accountNumber: 'ISI DI SINI',
    accountName: 'ISI DI SINI',
  },
  {
    id: 'gopay',
    label: 'GoPay',
    shortLabel: 'GoPay',
    accountNumber: 'ISI DI SINI',
    accountName: 'ISI DI SINI',
  },
  {
    id: 'shopeepay',
    label: 'ShopeePay',
    shortLabel: 'ShopeePay',
    accountNumber: 'ISI DI SINI',
    accountName: 'ISI DI SINI',
  },
  {
    id: 'bank',
    label: 'Transfer Bank',
    shortLabel: 'Transfer Bank',
    bankName: 'ISI DI SINI', // contoh: 'BCA / SeaBank / Mandiri'
    accountNumber: 'ISI DI SINI',
    accountName: 'ISI DI SINI',
  },
];

export function isPlaceholderValue(value?: string): boolean {
  if (!value) return true;
  const normalized = value.trim().toUpperCase();
  return normalized === '' || normalized === 'ISI DI SINI';
}

export function getPaymentMethod(id: PaymentMethodId | ''): PaymentMethodConfig | undefined {
  if (!id) return undefined;
  return PAYMENT_METHODS.find((m) => m.id === id);
}
