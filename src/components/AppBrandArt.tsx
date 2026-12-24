import type { ReactNode } from 'react';

export interface CustomBrandIconSpec {
  background: string;
  render: (uid: string) => ReactNode;
}

export const CUSTOM_APP_ART: Record<string, CustomBrandIconSpec> = {
  'chatgpt-plus': {
    background: 'linear-gradient(135deg, #10a37f 0%, #0b7a5e 100%)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <g
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M32 13c5.2 0 9.6 3.7 10.6 8.6a10.8 10.8 0 0 1 7.6 15.8 10.8 10.8 0 0 1-9.7 14.3 10.8 10.8 0 0 1-17 0 10.8 10.8 0 0 1-9.7-14.3 10.8 10.8 0 0 1 7.6-15.8C22.4 16.7 26.8 13 32 13Z" />
          <polygon points="32,23 40,27.5 40,36.5 32,41 24,36.5 24,27.5" />
          <path d="M32 13v10M42.6 21.6l-2.6 5.9M50.2 37.4L40 36.5M32 51V41M13.8 37.4L24 36.5M21.4 21.6l2.6 5.9" />
        </g>
      </svg>
    ),
  },

  quillbot: {
    background: 'linear-gradient(135deg, #49a05d 0%, #2d7a43 100%)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <path
          d="M49 14c-11 0-22 6-27 16-3 6-4 13-4 20 6-1 13-3 19-7 8-5 13-14 14-24 0-2-.5-4-2-5Z"
          fill="#FFFFFF"
        />
        <path
          d="M16 50c8-9 17-17 28-24"
          fill="none"
          stroke="#2d7a43"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M27 39l8 1M32 32l8 0M38 25l5-.5"
          fill="none"
          stroke="#49a05d"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },

  westnet: {
    background: 'linear-gradient(135deg, #1d4ed8 0%, #4338ca 100%)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <circle cx="32" cy="32" r="20" fill="none" stroke="#FFFFFF" strokeWidth="3.4" opacity="0.92" />
        <ellipse cx="32" cy="32" rx="10" ry="20" fill="none" stroke="#bae6fd" strokeWidth="2.6" />
        <path d="M13 32h38" stroke="#bae6fd" strokeWidth="2.6" strokeLinecap="round" />
        <path
          d="M19 24l6 17 7-13 7 13 6-17"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },

  ms365: {
    background: 'linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%)',
    render: (uid) => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <defs>
          <linearGradient id={`ms1-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6366f1" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
          <linearGradient id={`ms2-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        <path
          d="M32 10L12 21v22l12 7V28l18-10-10-8Z"
          fill={`url(#ms1-${uid})`}
        />
        <path
          d="M32 10l20 11v22L32 54l-8-4 18-10V22L32 10Z"
          fill={`url(#ms2-${uid})`}
        />
        <polygon points="32,24 42,30 42,40 32,46 22,40 22,30" fill="#FFFFFF" opacity="0.92" />
      </svg>
    ),
  },

  'wps-office': {
    background: 'linear-gradient(135deg, #f43f5e 0%, #dc2626 100%)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <path
          d="M11 19l11 28 10-19 10 19 11-28"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="6.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 47l10-19 5 9.5"
          fill="none"
          stroke="#fecaca"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },

  scribd: {
    background: 'linear-gradient(135deg, #1a7a84 0%, #0f4c54 100%)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <rect x="15" y="10" width="34" height="44" rx="7" fill="#FFFFFF" opacity="0.16" />
        <path
          d="M41 21c-2.5-3-7-4-11-3-5 1.2-7.8 4.8-7.2 8.2.7 3.8 4.4 5.2 9.2 6.2 5.2 1.1 9.5 2.7 10 7.2.6 5.4-4 9.6-10.8 9.6-5.2 0-9.3-2-11.2-5"
          fill="none"
          stroke="#fde68a"
          strokeWidth="6.2"
          strokeLinecap="round"
        />
        <circle cx="44" cy="18" r="3.5" fill="#fde68a" />
      </svg>
    ),
  },

  viu: {
    background: 'linear-gradient(135deg, #ffca00 0%, #f59e0b 100%)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2" aria-hidden="true">
        <path
          d="M12 20l10 25 10-25"
          fill="none"
          stroke="#18181b"
          strokeWidth="6.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="35" y="21" width="6.2" height="24" rx="3.1" fill="#18181b" />
        <circle cx="38.1" cy="14" r="3.8" fill="#18181b" />
        <path
          d="M46 21v14a8 8 0 0 0 11.5 7.2"
          fill="none"
          stroke="#18181b"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },

  wetv: {
    background: '#FFFFFF',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2" aria-hidden="true">
        <path d="M12 18l11 29 9-19" fill="none" stroke="#ff7a00" strokeWidth="7.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M23 47l9-19 10 19" fill="none" stroke="#18c964" strokeWidth="7.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M42 47l11-29" fill="none" stroke="#0090ff" strokeWidth="7.2" strokeLinecap="round" />
        <polygon points="28,22 39,28.5 28,35" fill="#ff2d55" />
      </svg>
    ),
  },

  'vidio-platinum': {
    background: 'linear-gradient(135deg, #ff1e42 0%, #c8102e 100%)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <circle cx="32" cy="32" r="22" fill="#FFFFFF" opacity="0.16" />
        <path
          d="M17 19l14 27 16-27"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="48" cy="18" r="5" fill="#fde047" />
      </svg>
    ),
  },

  loklok: {
    background: 'linear-gradient(135deg, #1f2937 0%, #0f172a 100%)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <rect x="10" y="18" width="44" height="32" rx="11" fill="#34d399" />
        <path d="M22 10l6 8M42 10l-6 8" stroke="#fde047" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="24" cy="33" r="6" fill="#FFFFFF" />
        <circle cx="40" cy="33" r="6" fill="#FFFFFF" />
        <circle cx="25.5" cy="33" r="3" fill="#0f172a" />
        <circle cx="41.5" cy="33" r="3" fill="#0f172a" />
        <path d="M26 43c2.5 2.8 9.5 2.8 12 0" fill="none" stroke="#0f172a" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },

  'vision-plus': {
    background: 'linear-gradient(135deg, #ff3b30 0%, #ff7a00 100%)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2" aria-hidden="true">
        <path
          d="M11 20l12 27 12-27"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="6.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M46 21v20M36 31h20"
          fill="none"
          stroke="#fef08a"
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },

  gagaoolala: {
    background: 'linear-gradient(135deg, #2e1065 0%, #0f172a 100%)',
    render: (uid) => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <defs>
          <linearGradient id={`gg-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ff4d6d" />
            <stop offset="30%" stopColor="#ffbe0b" />
            <stop offset="60%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#c084fc" />
          </linearGradient>
        </defs>
        <path
          d="M32 51S11 38.5 11 23.5c0-6.5 5-11.5 11.2-11.5 4.2 0 7.7 2.2 9.8 5.6 2.1-3.4 5.6-5.6 9.8-5.6C48 12 53 17 53 23.5 53 38.5 32 51 32 51Z"
          fill={`url(#gg-${uid})`}
        />
        <polygon points="28,22 41,29.5 28,37" fill="#FFFFFF" />
      </svg>
    ),
  },

  'drakor-id': {
    background: 'linear-gradient(135deg, #ff758f 0%, #fb7185 100%)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <rect x="9" y="15" width="46" height="34" rx="9" fill="#FFFFFF" />
        <path
          d="M32 42s-11-6.5-11-14a6 6 0 0 1 11-3.2A6 6 0 0 1 43 28c0 7.5-11 14-11 14Z"
          fill="#f43f5e"
        />
        <polygon points="29.5,27 36.5,31.5 29.5,36" fill="#FFFFFF" />
      </svg>
    ),
  },

  'mango-tv': {
    background: 'linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%)',
    render: (uid) => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <defs>
          <linearGradient id={`mg-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffb703" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
        </defs>
        <path
          d="M38 11c5-2 10 0 11 4-5 2-9 2-11-4Z"
          fill="#22c55e"
        />
        <path
          d="M34 15c11 0 19 8 18 19-1 12-12 20-23 20-9 0-16-6-15-15 1-11 9-24 20-24Z"
          fill={`url(#mg-${uid})`}
        />
        <path
          d="M23 36v-6c0-2 2-3.5 4-3.5s4 1.5 4 3.5v6m0-4c0-2 2-3.5 4-3.5s4 1.5 4 3.5v4"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },

  canva: {
    background: 'linear-gradient(135deg, #00c4cc 0%, #5a32ea 55%, #7d2ae8 100%)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <circle cx="32" cy="32" r="22" fill="none" stroke="#FFFFFF" strokeWidth="2.2" opacity="0.28" />
        <path
          d="M44 22.5c-2.5-3.2-6.5-4.8-11-4.5-9.5.6-16 8.2-15.6 17.4.4 7.8 5.8 12.6 12.8 12.6 6.2 0 11.4-3.6 14.2-8.8"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="6.4"
          strokeLinecap="round"
        />
        <circle cx="46" cy="18" r="3" fill="#a5f3fc" />
      </svg>
    ),
  },

  'capcut-pro': {
    background: 'linear-gradient(135deg, #18181b 0%, #09090b 100%)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <path
          d="M12 20h17l23 19v6H36L12 26v-6Z"
          fill="#FFFFFF"
        />
        <path
          d="M12 44h17l23-19v-6H36L12 38v6Z"
          fill="#e4e4e7"
        />
      </svg>
    ),
  },

  'dazzcam-ios': {
    background: 'linear-gradient(135deg, #292524 0%, #44403c 100%)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <rect x="9" y="16" width="46" height="34" rx="8" fill="#fef3c7" />
        <rect x="19" y="11" width="14" height="7" rx="3" fill="#f59e0b" />
        <circle cx="32" cy="33" r="12" fill="#292524" />
        <circle cx="32" cy="33" r="7.5" fill="#78716c" />
        <circle cx="32" cy="33" r="4" fill="#38bdf8" />
        <circle cx="47" cy="23" r="3" fill="#ef4444" />
      </svg>
    ),
  },

  'alight-motion': {
    background: 'linear-gradient(135deg, #0b252c 0%, #103940 100%)',
    render: (uid) => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <defs>
          <linearGradient id={`am-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#00f5a0" />
            <stop offset="50%" stopColor="#00d9f5" />
            <stop offset="100%" stopColor="#7b61ff" />
          </linearGradient>
        </defs>
        <circle cx="32" cy="32" r="20" fill="none" stroke={`url(#am-${uid})`} strokeWidth="5.5" />
        <circle cx="32" cy="32" r="11.5" fill="none" stroke="#a5f3fc" strokeWidth="4" strokeDasharray="46 18" strokeLinecap="round" />
        <circle cx="32" cy="32" r="4.5" fill="#FFFFFF" />
      </svg>
    ),
  },

  procreate: {
    background: 'linear-gradient(135deg, #171717 0%, #262626 100%)',
    render: (uid) => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <defs>
          <linearGradient id={`pc-${uid}`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="35%" stopColor="#a855f7" />
            <stop offset="70%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#facc15" />
          </linearGradient>
        </defs>
        <path
          d="M14 48c3-13 12-26 28-33 4-2 8-1 9 2-3 13-13 24-27 29-4 2-7 3-10 2Z"
          fill={`url(#pc-${uid})`}
        />
        <path
          d="M17 45c7-9 17-17 29-24"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          opacity="0.85"
        />
      </svg>
    ),
  },

  wink: {
    background: 'linear-gradient(135deg, #ff7eb3 0%, #ff4d8d 100%)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <rect x="11" y="13" width="42" height="38" rx="14" fill="#FFFFFF" opacity="0.22" />
        <path
          d="M18 33c3-6 9-6 12 0"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <circle cx="42" cy="31" r="5" fill="#FFFFFF" />
        <path
          d="M23 43c5 4.5 13 4.5 18 0"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path d="M47 16l1.8 4.2L53 22l-4.2 1.8L47 28l-1.8-4.2L41 22l4.2-1.8Z" fill="#fef08a" />
      </svg>
    ),
  },

  'beauty-plus': {
    background: 'linear-gradient(135deg, #fb7185 0%, #f472b6 55%, #fbcfe8 100%)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <rect x="11" y="18" width="42" height="31" rx="10" fill="#FFFFFF" />
        <rect x="24" y="12" width="16" height="8" rx="4" fill="#FFFFFF" />
        <circle cx="32" cy="33.5" r="10" fill="#f472b6" />
        <circle cx="32" cy="33.5" r="5.5" fill="#fff1f2" />
        <path d="M46 14l1.8 4 4 1.8-4 1.8-1.8 4-1.8-4-4-1.8 4-1.8Z" fill="#fde047" />
      </svg>
    ),
  },

  shortdrama: {
    background: 'linear-gradient(135deg, #e11d48 0%, #9333ea 100%)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <rect x="17" y="9" width="30" height="46" rx="8" fill="#FFFFFF" opacity="0.95" />
        <polygon points="27,22 42,32 27,42" fill="#e11d48" />
        <circle cx="32" cy="49" r="2.2" fill="#9333ea" />
      </svg>
    ),
  },

  dramabox: {
    background: 'linear-gradient(135deg, #7e22ce 0%, #ec4899 100%)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <rect x="12" y="23" width="40" height="29" rx="7" fill="#FFFFFF" />
        <rect x="9" y="17" width="46" height="10" rx="4" fill="#fde047" />
        <path d="M32 17c-2-6-9-8-10-4s4 4 10 4Zm0 0c2-6 9-8 10-4s-4 4-10 4Z" fill="#fde047" />
        <polygon points="27,31 41,38.5 27,46" fill="#be185d" />
      </svg>
    ),
  },

  dramawave: {
    background: 'linear-gradient(135deg, #06b6d4 0%, #6366f1 100%)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <path
          d="M10 38c6-12 12-12 18 0s12 12 18 0 6-12 8-10"
          fill="none"
          stroke="#a5f3fc"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M10 26c6-12 12-12 18 0s12 12 18 0"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx="48" cy="20" r="4" fill="#fde047" />
      </svg>
    ),
  },

  'aio-drama': {
    background: 'linear-gradient(135deg, #4f46e5 0%, #d946ef 100%)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <polygon points="32,9 53,21 53,43 32,55 11,43 11,21" fill="#FFFFFF" opacity="0.2" />
        <polygon points="32,14 48,23.5 48,40.5 32,50 16,40.5 16,23.5" fill="#FFFFFF" />
        <polygon points="27,23 42,32 27,41" fill="#6d28d9" />
      </svg>
    ),
  },

  dreamshort: {
    background: 'linear-gradient(135deg, #312e81 0%, #831843 100%)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <path
          d="M39 12a19 19 0 1 0 13 30 15 15 0 1 1-13-30Z"
          fill="#fde68a"
        />
        <polygon points="29,25 43,33 29,41" fill="#FFFFFF" />
        <circle cx="48" cy="18" r="3" fill="#f9a8d4" />
        <circle cx="52" cy="26" r="1.8" fill="#FFFFFF" />
      </svg>
    ),
  },

  turnitin: {
    background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <rect x="14" y="10" width="36" height="44" rx="7" fill="#FFFFFF" />
        <path d="M22 22h20M22 30h12" stroke="#bae6fd" strokeWidth="4" strokeLinecap="round" />
        <circle cx="42" cy="40" r="10" fill="#10b981" />
        <path d="M37.5 40l3.2 3.2L46.5 37" fill="none" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },

  'get-contact': {
    background: 'linear-gradient(135deg, #0ea5e9 0%, #0284c7 100%)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <path
          d="M32 9l19 8v15c0 12.5-8 20.5-19 24-11-3.5-19-11.5-19-24V17l19-8Z"
          fill="#FFFFFF"
        />
        <path
          d="M25 25c1 4 4 8 8 10 2 1 4-1 5.5-2.5l3 2.5c-.5 3.5-3.5 6-7 5.5-7-1-13.5-7.5-14.5-14.5-.5-3.5 2-6.5 5.5-7l2.5 3C26.5 22.5 24 23 25 25Z"
          fill="#0284c7"
        />
      </svg>
    ),
  },

  camscanner: {
    background: 'linear-gradient(135deg, #10b981 0%, #0f766e 100%)',
    render: () => (
      <svg viewBox="0 0 64 64" className="w-full h-full p-2.5" aria-hidden="true">
        <path
          d="M14 23v-6a4 4 0 0 1 4-4h6M40 13h6a4 4 0 0 1 4 4v6M50 41v6a4 4 0 0 1-4 4h-6M24 51h-6a4 4 0 0 1-4-4v-6"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4.6"
          strokeLinecap="round"
        />
        <text
          x="32"
          y="39"
          textAnchor="middle"
          fontFamily="Fredoka, sans-serif"
          fontWeight="700"
          fontSize="21"
          fill="#FFFFFF"
        >
          CS
        </text>
        <path d="M12 32h40" stroke="#a7f3d0" strokeWidth="2.4" opacity="0.65" />
      </svg>
    ),
  },
};
