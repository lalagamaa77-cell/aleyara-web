import type { CategoryInfo, ProductItem } from '../types';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'education',
    name: 'Education Apps',
    emoji: '📚',
    shortDesc: 'AI, menulis, terjemahan & belajar',
    pastelBg: 'linear-gradient(135deg, #E8F4FF 0%, #F4EEFF 100%)',
    pastelBorder: 'rgba(130, 180, 245, 0.55)',
    pastelGlow: 'rgba(147, 197, 253, 0.45)',
    accentColor: '#3B82F6',
    iconName: 'book',
  },
  {
    id: 'streaming',
    name: 'Streaming Apps',
    emoji: '🎬',
    shortDesc: 'Film, series & hiburan favorit',
    pastelBg: 'linear-gradient(135deg, #FFE8F1 0%, #FFF1E6 100%)',
    pastelBorder: 'rgba(244, 155, 193, 0.55)',
    pastelGlow: 'rgba(249, 168, 212, 0.45)',
    accentColor: '#EC4899',
    iconName: 'tv',
  },
  {
    id: 'streaming2',
    name: 'Streaming Apps 2',
    emoji: '🍿',
    shortDesc: 'Drakor, anime & tontonan Asia',
    pastelBg: 'linear-gradient(135deg, #FFF7DC 0%, #FFEAF2 100%)',
    pastelBorder: 'rgba(245, 206, 110, 0.6)',
    pastelGlow: 'rgba(253, 224, 71, 0.35)',
    accentColor: '#D97706',
    iconName: 'clapper',
  },
  {
    id: 'editing',
    name: 'Editing Apps',
    emoji: '🎨',
    shortDesc: 'Desain, foto, video & ilustrasi',
    pastelBg: 'linear-gradient(135deg, #F1EAFF 0%, #E6F4FF 100%)',
    pastelBorder: 'rgba(181, 150, 245, 0.55)',
    pastelGlow: 'rgba(196, 181, 253, 0.45)',
    accentColor: '#8B5CF6',
    iconName: 'palette',
  },
  {
    id: 'music',
    name: 'Music Apps',
    emoji: '🎵',
    shortDesc: 'Musik bebas iklan tiap hari',
    pastelBg: 'linear-gradient(135deg, #E8FFF6 0%, #E7F3FF 100%)',
    pastelBorder: 'rgba(110, 214, 180, 0.55)',
    pastelGlow: 'rgba(110, 231, 183, 0.38)',
    accentColor: '#059669',
    iconName: 'music',
  },
  {
    id: 'shortdrama',
    name: 'Short Drama',
    emoji: '🎞️',
    shortDesc: 'Drama pendek seru siap marathon',
    pastelBg: 'linear-gradient(135deg, #FFEBF5 0%, #F1EBFF 100%)',
    pastelBorder: 'rgba(232, 160, 215, 0.55)',
    pastelGlow: 'rgba(232, 121, 249, 0.32)',
    accentColor: '#C026D3',
    iconName: 'film',
  },
  {
    id: 'other',
    name: 'Other Apps',
    emoji: '✨',
    shortDesc: 'Turnitin, cek nomor, Zoom & scan',
    pastelBg: 'linear-gradient(135deg, #FFF5DE 0%, #EAF4FF 100%)',
    pastelBorder: 'rgba(230, 194, 125, 0.55)',
    pastelGlow: 'rgba(252, 211, 77, 0.35)',
    accentColor: '#2563EB',
    iconName: 'sparkles',
  },
];

export const PRODUCTS: ProductItem[] = [
  // ============================================
  // 1. EDUCATION APPS
  // ============================================
  {
    id: 'claude-ai-pro',
    slug: 'claude-ai-pro',
    name: 'CLAUDE AI PRO',
    categoryId: 'education',
    brandColor: '#D97757',
    initials: 'CA',
    simpleIconKey: 'siClaude',
    notes: [
      'Paket Private memiliki dua opsi 1bln sesuai daftar harga — silakan konfirmasi detailnya ke admin WA ya.',
    ],
    plans: [
      {
        id: 'sharing-5u',
        name: 'Sharing 5U',
        options: [
          { id: '1hr', duration: '1hr', price: 40000 },
          { id: '3hr', duration: '3hr', price: 55000 },
          { id: '7hr', duration: '7hr', price: 80000 },
          { id: '1bln', duration: '1bln', price: 150000 },
        ],
      },
      {
        id: 'sharing-3u',
        name: 'Sharing 3U',
        options: [
          { id: '1hr', duration: '1hr', price: 45000 },
          { id: '3hr', duration: '3hr', price: 65000 },
          { id: '7hr', duration: '7hr', price: 90000 },
          { id: '14hr', duration: '14hr', price: 150000 },
          { id: '1bln', duration: '1bln', price: 185000 },
        ],
      },
      {
        id: 'sharing-2u',
        name: 'Sharing 2U',
        options: [
          { id: '1hr', duration: '1hr', price: 50000 },
          { id: '3hr', duration: '3hr', price: 80000 },
          { id: '7hr', duration: '7hr', price: 115000 },
          { id: '14hr', duration: '14hr', price: 170000 },
          { id: '1bln', duration: '1bln', price: 250000 },
        ],
      },
      {
        id: 'private',
        name: 'Private',
        options: [
          { id: '1bln-75', duration: '1bln', price: 75000, note: 'Opsi Rp75.000 — cek detail ke admin' },
          { id: '3hr', duration: '3hr', price: 140000 },
          { id: '5hr', duration: '5hr', price: 150000 },
          { id: '7hr', duration: '7hr', price: 185000 },
          { id: '14hr', duration: '14hr', price: 250000 },
          { id: '1bln-415', duration: '1bln', price: 415000, note: 'Opsi Rp415.000' },
        ],
      },
    ],
  },
  {
    id: 'chatgpt-plus',
    slug: 'chatgpt-plus',
    name: 'CHATGPT PLUS',
    categoryId: 'education',
    brandColor: '#10A37F',
    initials: 'GP',
    plans: [
      {
        id: 'sharing-8u',
        name: 'Sharing 8U',
        options: [
          { id: '1hr', duration: '1hr', price: 12000 },
          { id: '3hr', duration: '3hr', price: 20000 },
          { id: '7hr', duration: '7hr', price: 30000 },
          { id: '1bln', duration: '1bln', price: 65000 },
        ],
      },
      {
        id: 'sharing-5u',
        name: 'Sharing 5U',
        options: [
          { id: '1hr', duration: '1hr', price: 15000 },
          { id: '3hr', duration: '3hr', price: 25000 },
          { id: '7hr', duration: '7hr', price: 35000 },
          { id: '1bln', duration: '1bln', price: 80000 },
        ],
      },
      {
        id: 'sharing-3u',
        name: 'Sharing 3U',
        options: [
          { id: '1hr', duration: '1hr', price: 25000 },
          { id: '3hr', duration: '3hr', price: 35000 },
          { id: '7hr', duration: '7hr', price: 50000 },
          { id: '1bln', duration: '1bln', price: 105000 },
        ],
      },
      {
        id: 'private',
        name: 'Private',
        options: [
          { id: '1bln', duration: '1bln (fullgar 1x replace)', price: 295000 },
        ],
      },
    ],
  },
  {
    id: 'gemini-ai',
    slug: 'gemini-ai',
    name: 'GEMINI AI',
    categoryId: 'education',
    brandColor: '#8E75B2',
    initials: 'GM',
    simpleIconKey: 'siGooglegemini',
    plans: [
      {
        id: 'private-plus',
        name: 'Private Plus (invite akun cust)',
        options: [
          { id: '1bln', duration: '1bln', price: 25000 },
          { id: '2bln', duration: '2bln', price: 40000 },
          { id: '3bln', duration: '3bln', price: 55000 },
          { id: '6bln', duration: '6bln', price: 85000 },
        ],
      },
      {
        id: 'private-pro',
        name: 'Private Pro (invite akun cust)',
        options: [
          { id: '1bln', duration: '1bln', price: 35000 },
          { id: '2bln', duration: '2bln', price: 50000 },
          { id: '3bln', duration: '3bln', price: 65000 },
          { id: '6bln', duration: '6bln', price: 95000 },
        ],
      },
    ],
  },
  {
    id: 'quillbot',
    slug: 'quillbot',
    name: 'QUILLBOT',
    categoryId: 'education',
    brandColor: '#499557',
    initials: 'QB',
    plans: [
      {
        id: 'sharing-8u',
        name: 'Sharing 8U',
        options: [
          { id: '7hr', duration: '7hr', price: 18000 },
          { id: '1bln', duration: '1bln', price: 30000 },
        ],
      },
      {
        id: 'sharing-5u',
        name: 'Sharing 5U',
        options: [
          { id: '7hr', duration: '7hr', price: 20000 },
          { id: '1bln', duration: '1bln', price: 38000 },
        ],
      },
      {
        id: 'private',
        name: 'Private',
        options: [{ id: '1bln', duration: '1bln', price: 60000 }],
      },
    ],
  },
  {
    id: 'grammarly',
    slug: 'grammarly',
    name: 'GRAMMARLY',
    categoryId: 'education',
    brandColor: '#027E6F',
    initials: 'GR',
    simpleIconKey: 'siGrammarly',
    plans: [
      {
        id: 'sharing',
        name: 'Sharing',
        options: [
          { id: '7hr', duration: '7hr', price: 20000 },
          { id: '1bln', duration: '1bln', price: 25000 },
        ],
      },
    ],
  },
  {
    id: 'deepl-pro',
    slug: 'deepl-pro',
    name: 'DEEPL PRO',
    categoryId: 'education',
    brandColor: '#0F2B46',
    initials: 'DL',
    simpleIconKey: 'siDeepl',
    plans: [
      {
        id: 'sharing',
        name: 'Sharing',
        options: [
          { id: '7hr', duration: '7hr', price: 15000 },
          { id: '14hr', duration: '14hr', price: 25000 },
          { id: '1bln', duration: '1bln', price: 30000 },
          { id: '2bln', duration: '2bln', price: 50000 },
          { id: '3bln', duration: '3bln', price: 65000 },
        ],
      },
      {
        id: 'private',
        name: 'Private',
        options: [
          { id: '1hr', duration: '1hr', price: 11000 },
          { id: '3hr', duration: '3hr', price: 15000 },
          { id: '7hr', duration: '7hr', price: 25000 },
          { id: '14hr', duration: '14hr', price: 35000 },
          { id: '1bln', duration: '1bln', price: 45000 },
          { id: '2bln', duration: '2bln', price: 75000 },
          { id: '3bln', duration: '3bln', price: 95000 },
        ],
      },
    ],
  },
  {
    id: 'westnet',
    slug: 'westnet',
    name: 'WESTNET',
    categoryId: 'education',
    brandColor: '#2563EB',
    initials: 'WN',
    plans: [
      {
        id: 'sharing-3u',
        name: 'Sharing 3U',
        options: [
          { id: '1hr', duration: '1hr', price: 5000 },
          { id: '3hr', duration: '3hr', price: 8000 },
          { id: '7hr', duration: '7hr', price: 10000 },
          { id: '1bln', duration: '1bln', price: 15000 },
        ],
      },
      {
        id: 'private',
        name: 'Private',
        options: [{ id: '1bln', duration: '1bln', price: 185000 }],
      },
    ],
  },
  {
    id: 'ms365',
    slug: 'ms365',
    name: 'MS365',
    categoryId: 'education',
    brandColor: '#D83B01',
    initials: 'M3',
    plans: [
      {
        id: 'sharing',
        name: 'Sharing',
        options: [{ id: '1bln', duration: '1bln', price: 15000 }],
      },
      {
        id: 'private',
        name: 'Private',
        options: [{ id: '1bln', duration: '1bln', price: 38000 }],
      },
    ],
  },
  {
    id: 'wps-office',
    slug: 'wps-office',
    name: 'WPS OFFICE',
    categoryId: 'education',
    brandColor: '#F15A24',
    initials: 'WP',
    plans: [
      {
        id: 'sharing',
        name: 'Sharing',
        options: [{ id: '1bln', duration: '1bln', price: 20000 }],
      },
      {
        id: 'private',
        name: 'Private',
        options: [{ id: '1th', duration: '1th', price: 30000 }],
      },
    ],
  },
  {
    id: 'scribd',
    slug: 'scribd',
    name: 'SCRIBD',
    categoryId: 'education',
    brandColor: '#1E7B85',
    initials: 'SC',
    plans: [
      {
        id: 'sharing',
        name: 'Sharing',
        options: [
          { id: '1bln', duration: '1bln', price: 15000 },
          { id: '2bln', duration: '2bln', price: 25000 },
          { id: '3bln', duration: '3bln', price: 35000 },
        ],
      },
      {
        id: 'private',
        name: 'Private',
        options: [{ id: '1bln', duration: '1bln', price: 38000 }],
      },
    ],
  },
  {
    id: 'duolingo',
    slug: 'duolingo',
    name: 'DUOLINGO',
    categoryId: 'education',
    brandColor: '#58CC02',
    initials: 'DU',
    simpleIconKey: 'siDuolingo',
    plans: [
      {
        id: 'famplan',
        name: 'Famplan',
        options: [
          { id: '1bln', duration: '1bln', price: 20000 },
          { id: '3bln', duration: '3bln', price: 40000 },
          { id: '6bln', duration: '6bln', price: 70000 },
        ],
      },
      {
        id: 'famhead',
        name: 'Famhead',
        options: [{ id: '1bln', duration: '1bln', price: 45000 }],
      },
    ],
  },

  // ============================================
  // 2. STREAMING APPS
  // ============================================
  {
    id: 'netflix',
    slug: 'netflix',
    name: 'NETFLIX',
    categoryId: 'streaming',
    brandColor: '#E50914',
    initials: 'NF',
    simpleIconKey: 'siNetflix',
    plans: [
      {
        id: '1p2u',
        name: '1P2U',
        options: [
          { id: '1bln', duration: '1bln', price: 33000 },
          { id: '2bln', duration: '2bln', price: 60000 },
          { id: '3bln', duration: '3bln', price: 85000 },
        ],
      },
      {
        id: '1p1u',
        name: '1P1U',
        options: [
          { id: '1hr', duration: '1hr', price: 7000 },
          { id: '3hr', duration: '3hr', price: 12000 },
          { id: '7hr', duration: '7hr', price: 20000 },
          { id: '1bln', duration: '1bln', price: 45000 },
          { id: '2bln', duration: '2bln', price: 88000 },
          { id: '3bln', duration: '3bln', price: 130000 },
        ],
      },
      {
        id: 'semi-private',
        name: 'Semi Private',
        options: [{ id: '1bln', duration: '1bln', price: 60000 }],
      },
    ],
  },
  {
    id: 'youtube',
    slug: 'youtube',
    name: 'YOUTUBE',
    categoryId: 'streaming',
    brandColor: '#FF0000',
    initials: 'YT',
    simpleIconKey: 'siYoutube',
    plans: [
      {
        id: 'famplan',
        name: 'Famplan',
        options: [
          { id: '1bln', duration: '1bln', price: 20000 },
          { id: '2bln', duration: '2bln', price: 25000 },
        ],
      },
      {
        id: 'indplan',
        name: 'Indplan',
        options: [
          { id: '1bln', duration: '1bln', price: 25000 },
          { id: '3bln-renew', duration: '3bln renewal', price: 60000 },
          { id: '3bln-norenew', duration: '3bln no renewal', price: 70000 },
        ],
      },
    ],
  },
  {
    id: 'viu',
    slug: 'viu',
    name: 'VIU',
    categoryId: 'streaming',
    brandColor: '#F5B800',
    textColor: '#2B2100',
    initials: 'VU',
    plans: [
      {
        id: 'private-biasa',
        name: 'Private Biasa (2U)',
        options: [
          { id: '1bln', duration: '1bln', price: 10000 },
          { id: '2bln', duration: '2bln', price: 15000 },
          { id: '3bln', duration: '3bln', price: 20000 },
          { id: '6bln', duration: '6bln', price: 30000 },
          { id: '1th', duration: '1th (garansi 6bln)', price: 40000 },
        ],
      },
      {
        id: 'private-antilimit',
        name: 'Private Anti Limit (1U)',
        options: [
          { id: '1bln', duration: '1bln', price: 15000 },
          { id: '2bln', duration: '2bln', price: 20000 },
          { id: '3bln', duration: '3bln', price: 25000 },
          { id: '6bln', duration: '6bln', price: 40000 },
          { id: '1th', duration: '1th (garansi 6bln)', price: 50000 },
        ],
      },
    ],
  },
  {
    id: 'wetv',
    slug: 'wetv',
    name: 'WETV',
    categoryId: 'streaming',
    brandColor: '#FF6A00',
    initials: 'WT',
    plans: [
      {
        id: 'sharing-6u',
        name: 'Sharing 6U',
        options: [
          { id: '1hr', duration: '1hr', price: 5000 },
          { id: '3hr', duration: '3hr', price: 10000 },
          { id: '7hr', duration: '7hr', price: 14000 },
          { id: '1bln', duration: '1bln', price: 20000 },
        ],
      },
      {
        id: 'antilimit-3u',
        name: 'Anti Limit 3U',
        options: [{ id: '1bln', duration: '1bln', price: 30000 }],
      },
      {
        id: 'private',
        name: 'Private',
        options: [{ id: '1bln', duration: '1bln', price: 45000 }],
      },
    ],
  },
  {
    id: 'vidio-platinum',
    slug: 'vidio-platinum',
    name: 'VIDIO PLATINUM',
    categoryId: 'streaming',
    brandColor: '#ED1C24',
    initials: 'VP',
    plans: [
      {
        id: 'sharing-8u',
        name: 'Sharing 8U',
        options: [
          { id: '1hr', duration: '1hr', price: 7000 },
          { id: '3hr', duration: '3hr', price: 15000 },
          { id: '5hr', duration: '5hr', price: 17000 },
          { id: '7hr', duration: '7hr', price: 22000 },
          { id: '1bln', duration: '1bln', price: 40000 },
        ],
      },
      {
        id: 'antilimit-4u',
        name: 'Anti Limit 4U',
        options: [
          { id: '1hr', duration: '1hr', price: 12000 },
          { id: '3hr', duration: '3hr', price: 20000 },
          { id: '5hr', duration: '5hr', price: 25000 },
          { id: '7hr', duration: '7hr', price: 30000 },
          { id: '1bln', duration: '1bln', price: 60000 },
        ],
      },
      {
        id: 'private',
        name: 'Private',
        options: [{ id: '1bln', duration: '1bln', price: 160000 }],
      },
    ],
  },
  {
    id: 'hbo-max',
    slug: 'hbo-max',
    name: 'HBO MAX',
    categoryId: 'streaming',
    brandColor: '#000000',
    initials: 'HB',
    simpleIconKey: 'siHbomax',
    plans: [
      {
        id: 'standard',
        name: 'Standard',
        options: [
          { id: '1hr', duration: '1hr', price: 7000 },
          { id: '3hr', duration: '3hr', price: 12000 },
          { id: '7hr', duration: '7hr', price: 18000 },
          { id: '1bln', duration: '1bln', price: 28000 },
        ],
      },
      {
        id: 'ultimate',
        name: 'Ultimate',
        options: [
          { id: '1hr', duration: '1hr', price: 9000 },
          { id: '3hr', duration: '3hr', price: 15000 },
          { id: '7hr', duration: '7hr', price: 20000 },
          { id: '1bln-8u', duration: '1bln (8U)', price: 38000 },
          { id: '1bln-4u', duration: '1bln (4U)', price: 50000 },
        ],
      },
      {
        id: 'private',
        name: 'Private',
        options: [{ id: 'std-1bln', duration: 'Standard 1bln', price: 75000 }],
      },
    ],
  },
  {
    id: 'loklok',
    slug: 'loklok',
    name: 'LOKLOK',
    categoryId: 'streaming',
    brandColor: '#00BFA5',
    initials: 'LK',
    plans: [
      {
        id: 'sharing-basic',
        name: 'Sharing Basic',
        options: [
          { id: '1hr', duration: '1hr', price: 5000 },
          { id: '3hr', duration: '3hr', price: 10000 },
          { id: '5hr', duration: '5hr', price: 13000 },
          { id: '7hr', duration: '7hr', price: 15000 },
          { id: '1bln-3u', duration: '1bln (3U)', price: 27000 },
        ],
      },
      {
        id: 'sharing-standard',
        name: 'Sharing Standard',
        options: [
          { id: '1hr', duration: '1hr', price: 8000 },
          { id: '3hr', duration: '3hr', price: 15000 },
          { id: '7hr', duration: '7hr', price: 20000 },
          { id: '14hr', duration: '14hr', price: 26000 },
          { id: '1bln', duration: '1bln', price: 35000 },
        ],
      },
      {
        id: 'private-basic',
        name: 'Private Basic',
        options: [
          { id: '1hr', duration: '1hr', price: 7000 },
          { id: '3hr', duration: '3hr', price: 15000 },
          { id: '7hr', duration: '7hr', price: 20000 },
          { id: '11hr', duration: '11hr', price: 25000 },
          { id: '1bln', duration: '1bln', price: 65000 },
        ],
      },
    ],
  },

  // ============================================
  // 3. STREAMING APPS 2
  // ============================================
  {
    id: 'vision-plus',
    slug: 'vision-plus',
    name: 'VISION+',
    categoryId: 'streaming2',
    brandColor: '#1E3A8A',
    initials: 'V+',
    plans: [
      {
        id: 'sharing',
        name: 'Sharing',
        options: [
          { id: '1hr', duration: '1hr', price: 8000 },
          { id: '3hr', duration: '3hr', price: 11000 },
          { id: '7hr', duration: '7hr', price: 15000 },
          { id: '1bln', duration: '1bln', price: 25000 },
        ],
      },
      {
        id: 'private',
        name: 'Private',
        options: [
          { id: '1hr', duration: '1hr', price: 13000 },
          { id: '3hr', duration: '3hr', price: 18000 },
          { id: '7hr', duration: '7hr', price: 25000 },
          { id: '1bln', duration: '1bln', price: 50000 },
        ],
      },
    ],
  },
  {
    id: 'gagaoolala',
    slug: 'gagaoolala',
    name: 'GAGAOOLALA',
    categoryId: 'streaming2',
    brandColor: '#7C3AED',
    initials: 'GG',
    plans: [
      {
        id: 'sharing',
        name: 'Sharing',
        options: [{ id: '1bln', duration: '1bln', price: 25000 }],
      },
      {
        id: 'private',
        name: 'Private',
        options: [{ id: '1bln', duration: '1bln', price: 45000 }],
      },
    ],
  },
  {
    id: 'drakor-id',
    slug: 'drakor-id',
    name: 'DRAKOR ID',
    categoryId: 'streaming2',
    brandColor: '#E11D48',
    initials: 'DK',
    plans: [
      {
        id: 'sharing',
        name: 'Sharing',
        options: [
          { id: '1bln', duration: '1bln', price: 15000 },
          { id: '3bln', duration: '3bln', price: 35000 },
          { id: '1th', duration: '1th', price: 45000 },
        ],
      },
      {
        id: 'private',
        name: 'Private',
        options: [
          { id: '1bln', duration: '1bln', price: 30000 },
          { id: '3bln', duration: '3bln', price: 40000 },
        ],
      },
    ],
  },
  {
    id: 'mango-tv',
    slug: 'mango-tv',
    name: 'MANGO TV',
    categoryId: 'streaming2',
    brandColor: '#F97316',
    initials: 'MT',
    plans: [
      {
        id: 'vip',
        name: 'VIP',
        options: [
          { id: '7hr', duration: '7hr', price: 12000 },
          { id: '1bln', duration: '1bln', price: 25000 },
        ],
      },
      {
        id: 'svip',
        name: 'SVIP',
        options: [
          { id: '7hr', duration: '7hr', price: 16000 },
          { id: '1bln', duration: '1bln', price: 30000 },
        ],
      },
    ],
  },

  // ============================================
  // 4. EDITING APPS
  // ============================================
  {
    id: 'canva',
    slug: 'canva',
    name: 'CANVA',
    categoryId: 'editing',
    brandColor: '#00C4CC',
    initials: 'CV',
    notes: ['Indplan & Mixplan wajib akun fresh (belum pernah premium).'],
    addons: [
      { id: 'akun-seller', name: 'Akun seller', price: 4000 },
    ],
    plans: [
      {
        id: 'famplan',
        name: 'Famplan',
        options: [
          { id: '1bln', duration: '1bln', price: 20000 },
          { id: '2bln', duration: '2bln', price: 25000 },
        ],
      },
      {
        id: 'indplan',
        name: 'Indplan',
        options: [
          { id: '1bln', duration: '1bln', price: 25000 },
          { id: '3bln-renew', duration: '3bln renewal', price: 60000 },
          { id: '3bln-norenew', duration: '3bln no renewal', price: 70000 },
        ],
      },
      {
        id: 'mixplan',
        name: 'Mixplan',
        options: [
          { id: '3bln', duration: '3bln', price: 45000 },
          { id: '4bln', duration: '4bln', price: 55000 },
        ],
      },
    ],
  },
  {
    id: 'capcut-pro',
    slug: 'capcut-pro',
    name: 'CAPCUT PRO',
    categoryId: 'editing',
    brandColor: '#111827',
    initials: 'CC',
    addons: [
      { id: 'replace', name: 'Replace', price: 5000 },
      { id: 'draft-project', name: 'Draft Project', price: 5000 },
    ],
    plans: [
      {
        id: 'famplan',
        name: 'Famplan',
        options: [
          { id: '1bln', duration: '1bln', price: 28000 },
          { id: '2bln', duration: '2bln', price: 52000 },
          { id: '3bln', duration: '3bln', price: 75000 },
        ],
      },
      {
        id: 'indplan',
        name: 'Indplan',
        options: [
          { id: '1bln', duration: '1bln', price: 35000 },
          { id: '2bln', duration: '2bln', price: 55000 },
        ],
      },
    ],
  },
  {
    id: 'picsart',
    slug: 'picsart',
    name: 'PICSART',
    categoryId: 'editing',
    brandColor: '#C209C1',
    initials: 'PA',
    simpleIconKey: 'siPicsart',
    plans: [
      {
        id: 'sharing',
        name: 'Sharing',
        options: [{ id: '1bln', duration: '1bln', price: 15000 }],
      },
      {
        id: 'private',
        name: 'Private',
        options: [{ id: '1bln', duration: '1bln', price: 25000 }],
      },
    ],
  },
  {
    id: 'dazzcam-ios',
    slug: 'dazzcam-ios',
    name: 'DAZZCAM iOS',
    categoryId: 'editing',
    brandColor: '#F59E0B',
    initials: 'DC',
    plans: [
      {
        id: 'lifetime',
        name: 'Lifetime',
        options: [
          { id: '6bln', duration: 'garansi 6bln', price: 35000 },
          { id: '1th', duration: 'garansi 1th', price: 50000 },
        ],
      },
    ],
  },
  {
    id: 'alight-motion',
    slug: 'alight-motion',
    name: 'ALIGHT MOTION',
    categoryId: 'editing',
    brandColor: '#00C853',
    initials: 'AM',
    plans: [
      {
        id: 'sharing',
        name: 'Sharing',
        options: [
          { id: '1bln', duration: '1bln', price: 15000 },
          { id: '1th', duration: '1th', price: 35000 },
        ],
      },
      {
        id: 'private',
        name: 'Private',
        options: [
          { id: '1bln', duration: '1bln', price: 35000 },
          { id: '1th', duration: '1th', price: 55000 },
        ],
      },
    ],
  },
  {
    id: 'procreate',
    slug: 'procreate',
    name: 'PROCREATE',
    categoryId: 'editing',
    brandColor: '#4F46E5',
    initials: 'PC',
    plans: [
      {
        id: 'lifetime',
        name: 'Lifetime',
        options: [
          { id: '6bln', duration: 'garansi 6bln', price: 35000 },
          { id: '1th', duration: 'garansi 1th', price: 40000 },
        ],
      },
    ],
  },
  {
    id: 'wink',
    slug: 'wink',
    name: 'WINK',
    categoryId: 'editing',
    brandColor: '#F472B6',
    initials: 'WK',
    plans: [
      {
        id: 'sharing',
        name: 'Sharing',
        options: [
          { id: '7hr', duration: '7hr', price: 20000 },
          { id: '1bln', duration: '1bln', price: 38000 },
        ],
      },
      {
        id: 'private',
        name: 'Private',
        options: [
          { id: '7hr', duration: '7hr', price: 25000 },
          { id: '1bln', duration: '1bln', price: 60000 },
        ],
      },
    ],
  },
  {
    id: 'beauty-plus',
    slug: 'beauty-plus',
    name: 'BEAUTY PLUS',
    categoryId: 'editing',
    brandColor: '#EC4899',
    initials: 'BP',
    plans: [
      {
        id: 'ios',
        name: 'iOS',
        options: [{ id: '6bln', duration: 'Lifetime garansi 6bln', price: 33000 }],
      },
      {
        id: 'android',
        name: 'Android',
        options: [
          { id: '6bln', duration: 'Lifetime garansi 6bln', price: 33000 },
          { id: '1th', duration: 'garansi 1th', price: 40000 },
        ],
      },
    ],
  },

  // ============================================
  // 5. MUSIC APPS
  // ============================================
  {
    id: 'spotify',
    slug: 'spotify',
    name: 'SPOTIFY',
    categoryId: 'music',
    brandColor: '#1ED760',
    initials: 'SP',
    simpleIconKey: 'siSpotify',
    notes: [
      'Renew per bulan di-invite ke tim berbeda; no renew tetap di tim yang sama sampai durasi habis.',
    ],
    addons: [
      { id: 'designer', name: 'Designer', price: 2000 },
    ],
    plans: [
      {
        id: 'famplan',
        name: 'Famplan',
        options: [
          { id: '1bln', duration: '1bln', price: 28000 },
          { id: '2bln', duration: '2bln', price: 52000 },
          { id: '3bln', duration: '3bln', price: 75000 },
        ],
      },
      {
        id: 'indplan',
        name: 'Indplan',
        options: [
          { id: '1bln', duration: '1bln', price: 35000 },
          { id: '2bln', duration: '2bln', price: 55000 },
        ],
      },
      {
        id: 'lifetime',
        name: 'Lifetime',
        options: [
          { id: '6bln', duration: 'garansi 6bln', price: 40000 },
          { id: '1th', duration: 'garansi 1th', price: 45000 },
        ],
      },
      {
        id: 'pro-bulanan-norenew',
        name: 'Pro Member Bulanan (no renew)',
        options: [
          { id: '2bln', duration: '2bln', price: 20000 },
          { id: '3bln', duration: '3bln', price: 23000 },
        ],
      },
      {
        id: 'renew-3bln',
        name: 'Renew per 3 bulan',
        options: [
          { id: '6bln', duration: '6bln', price: 30000 },
          { id: '1th-6bln', duration: '1th (garansi 6bln)', price: 40000 },
          { id: '1th-full', duration: '1th (full garansi)', price: 50000 },
        ],
      },
    ],
  },
  {
    id: 'apple-music',
    slug: 'apple-music',
    name: 'APPLE MUSIC',
    categoryId: 'music',
    brandColor: '#FA243C',
    initials: 'AM',
    simpleIconKey: 'siApplemusic',
    notes: [
      'Tersedia dua opsi 1bln sesuai daftar harga — silakan konfirmasi detailnya ke admin WA ya.',
    ],
    plans: [
      {
        id: 'family-plan',
        name: 'Family Plan',
        options: [
          { id: '1bln-25', duration: '1bln', price: 25000, note: 'Opsi Rp25.000' },
          { id: '1bln-70', duration: '1bln', price: 70000, note: 'Opsi Rp70.000' },
        ],
      },
    ],
  },

  // ============================================
  // 6. SHORT DRAMA
  // ============================================
  {
    id: 'shortdrama',
    slug: 'shortdrama',
    name: 'SHORTDRAMA',
    categoryId: 'shortdrama',
    brandColor: '#E11D48',
    initials: 'SD',
    notes: [
      'Paket Reguler memiliki dua opsi 1bln sesuai daftar harga — silakan konfirmasi detailnya ke admin WA ya.',
    ],
    plans: [
      {
        id: 'reguler',
        name: 'Reguler',
        options: [
          { id: '1bln-20', duration: '1bln', price: 20000, note: 'Opsi Rp20.000' },
          { id: '1bln-45', duration: '1bln', price: 45000, note: 'Opsi Rp45.000' },
          { id: '2bln', duration: '2bln', price: 58000 },
          { id: '3bln', duration: '3bln', price: 160000 },
        ],
      },
      {
        id: 'student',
        name: 'Student',
        options: [
          { id: '1bln', duration: '1bln', price: 35000 },
          { id: '2bln', duration: '2bln', price: 70000 },
        ],
      },
    ],
  },
  {
    id: 'dramabox',
    slug: 'dramabox',
    name: 'DRAMABOX',
    categoryId: 'shortdrama',
    brandColor: '#DB2777',
    initials: 'DB',
    plans: [
      {
        id: 'student-legal-ppj',
        name: 'Student Legal PPJ',
        options: [{ id: '1bln', duration: '1bln', price: 35000 }],
      },
      {
        id: 'login-app',
        name: 'Login App',
        options: [
          { id: '7hr', duration: '7hr', price: 10000 },
          { id: '1bln', duration: '1bln', price: 20000 },
        ],
      },
      {
        id: 'login-web',
        name: 'Login Web',
        options: [
          { id: '7hr', duration: '7hr', price: 37000 },
          { id: '1bln', duration: '1bln', price: 90000 },
        ],
      },
    ],
  },
  {
    id: 'dramawave',
    slug: 'dramawave',
    name: 'DRAMAWAVE',
    categoryId: 'shortdrama',
    brandColor: '#7C3AED',
    initials: 'DW',
    plans: [
      {
        id: 'sharing-login-app',
        name: 'Sharing Login App',
        options: [
          { id: '1hr', duration: '1hr', price: 20000 },
          { id: '7hr', duration: '7hr', price: 55000 },
        ],
      },
      {
        id: 'private-login-web',
        name: 'Private Login Web',
        options: [
          { id: '7hr', duration: '7hr', price: 40000 },
          { id: '1bln', duration: '1bln', price: 70000 },
        ],
      },
    ],
  },
  {
    id: 'aio-drama',
    slug: 'aio-drama',
    name: 'AIO DRAMA',
    categoryId: 'shortdrama',
    brandColor: '#9333EA',
    initials: 'AD',
    plans: [
      {
        id: 'private-login-web',
        name: 'Private Login Web',
        options: [
          { id: '3hr', duration: '3hr', price: 15000 },
          { id: '7hr', duration: '7hr', price: 25000 },
          { id: '1bln', duration: '1bln', price: 45000 },
        ],
      },
    ],
  },
  {
    id: 'dreamshort',
    slug: 'dreamshort',
    name: 'DREAMSHORT',
    categoryId: 'shortdrama',
    brandColor: '#C026D3',
    initials: 'DS',
    plans: [
      {
        id: 'login-web',
        name: 'Login Web',
        options: [
          { id: '7hr', duration: '7hr', price: 25000 },
          { id: '1bln', duration: '1bln', price: 50000 },
        ],
      },
    ],
  },

  // ============================================
  // 7. OTHER APPS
  // ============================================
  {
    id: 'turnitin',
    slug: 'turnitin',
    name: 'TURNITIN',
    categoryId: 'other',
    brandColor: '#0071BC',
    initials: 'TN',
    plans: [
      {
        id: 'tampilan-lama',
        name: 'Tampilan Lama',
        options: [
          { id: '1x', duration: '1x cek', price: 15000 },
          { id: '2x', duration: '2x', price: 30000 },
          { id: '3x', duration: '3x', price: 45000 },
        ],
      },
      {
        id: 'tampilan-baru',
        name: 'Tampilan Baru',
        options: [
          { id: '1x', duration: '1x cek', price: 16000 },
          { id: '2x', duration: '2x', price: 32000 },
          { id: '3x', duration: '3x', price: 48000 },
        ],
      },
      {
        id: 'ai-turnitin',
        name: 'AI Turnitin',
        options: [
          { id: '1x', duration: '1x cek', price: 30000 },
          { id: '2x', duration: '2x', price: 55000 },
        ],
      },
    ],
  },
  {
    id: 'get-contact',
    slug: 'get-contact',
    name: 'GET CONTACT',
    categoryId: 'other',
    brandColor: '#00A8E8',
    initials: 'GC',
    plans: [
      {
        id: 'cek-nomor',
        name: 'Cek Nomor',
        options: [{ id: '1x', duration: '1x', price: 1000 }],
      },
    ],
  },
  {
    id: 'zoom',
    slug: 'zoom',
    name: 'ZOOM',
    categoryId: 'other',
    brandColor: '#0B5CFF',
    initials: 'ZM',
    simpleIconKey: 'siZoom',
    notes: ['Detail paket & durasi silakan tanyakan dulu ke admin WhatsApp ya!'],
    plans: [
      {
        id: 'paket-admin',
        name: 'Paket (tanyakan admin)',
        options: [{ id: 'paket', duration: 'tanyakan admin', price: 5000 }],
      },
    ],
  },
  {
    id: 'camscanner',
    slug: 'camscanner',
    name: 'CAMSCANNER',
    categoryId: 'other',
    brandColor: '#19BC9C',
    initials: 'CS',
    plans: [
      {
        id: 'sharing',
        name: 'Sharing',
        options: [
          { id: '1bln', duration: '1bln', price: 20000 },
          { id: '3bln', duration: '3bln', price: 35000 },
          { id: '1th', duration: '1th', price: 40000 },
        ],
      },
      {
        id: 'private',
        name: 'Private',
        options: [{ id: '1bln', duration: '1bln', price: 40000 }],
      },
    ],
  },
];

export function getProductsByCategory(categoryId: string): ProductItem[] {
  return PRODUCTS.filter((p) => p.categoryId === categoryId);
}

export function getCategoryById(categoryId: string): CategoryInfo | undefined {
  return CATEGORIES.find((c) => c.id === categoryId);
}

export function getStartingPrice(product: ProductItem): number {
  let min = Infinity;
  for (const plan of product.plans) {
    for (const opt of plan.options) {
      if (opt.price < min) min = opt.price;
    }
  }
  return min === Infinity ? 0 : min;
}
