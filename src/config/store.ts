import type { PaymentMethodConfig, PaymentMethodId } from '../types';

export const STORE_CONFIG = {
  name: "ALEYARA'S STORE",
  tagline: 'Aplikasi Premium · Trusted & Ramah',
  logoUrl: '/assets/aistudio/IMG_0151_6e241039.jpeg',
  bannerUrl: '/assets/aistudio/IMG_0150_6ae2d7ca.jpeg',

  // Wording persis sesuai screenshot header (IMG_0156)
  headerWordingLines: [
    '🍟 ° 🌈 @ pura puRa kebal ❨ when yh ❩ ⭐ ── padahal',
    'juga pengen 🏃‍♀️ “diserBu” 100 custOmer .. ° 🍀🍅 ⌗',
    '🌸 💧 ∖∕ itaiyo — itaiYo ⋈ 🍱🛝 ও tTrusted 。🧃',
  ],
  headerWordingHandle: '@aleywra',
  headerWordingHandleUrl: 'https://x.com/aleywra',

  whatsappNumberDisplay: '081226054879',
  whatsappNumberIntl: '6281226054879',
  whatsappBaseUrl: 'https://wa.me/6281226054879',
  testiUrl: 'https://bit.ly/aleyaraproof',

  xAccounts: [
    { handle: '@aleypwa', url: 'https://x.com/aleypwa' },
    { handle: '@aleywra', url: 'https://x.com/aleywra' },
    { handle: '@aleyaraw', url: 'https://x.com/aleyaraw' },
  ],

  marqueeItems: [
    'Selamat datang di Aleyara’s Store!',
    'Trusted & ramah untuk semua customer',
    'Klik kategori, pilih durasi, langsung checkout ke WA',
    'Tanya stok & garansi? Chat admin WhatsApp 081226054879',
    'Cek testimoni asli di bit.ly/aleyaraproof',
  ],

  highlights: [
    {
      title: 'Trusted & Aman',
      desc: 'Cek bukti & testimoni asli customer di bit.ly/aleyaraproof.',
    },
    {
      title: 'Respon Ramah',
      desc: 'Bingung pilih tipe akun? Tanya aja dulu lewat WhatsApp.',
    },
    {
      title: 'Order Sat-Set',
      desc: 'Pilih paket, isi keranjang, rekap otomatis siap kirim ke WA.',
    },
  ],
} as const;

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
