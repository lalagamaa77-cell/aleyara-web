import { useEffect, useRef, useState } from 'react';
import { Clock, X } from 'lucide-react';
import { getStoreOpenStatus, STORE_CONFIG } from '../config/store';
import { buildWhatsAppAskUrl } from '../utils/format';
import { BrandSocialIcon } from './AppLogo';

export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const status = getStoreOpenStatus();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [open]);

  return (
    <div
      ref={wrapRef}
      className="fixed right-4 bottom-24 md:right-6 md:bottom-6 z-30 flex flex-col items-end gap-2"
    >
      {open && (
        <div
          role="dialog"
          aria-label="Pilih Admin WhatsApp"
          className="animate-modal-pop glow-card rounded-2xl p-3 w-64 space-y-2 border border-purple-200/80 shadow-xl"
        >
          <div className="flex items-center justify-between gap-2 px-1">
            <div>
              <p className="font-display text-sm font-bold text-[#2b2540] leading-tight">
                Pilih Admin WA
              </p>
              <p className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6b6285]">
                <Clock className="w-3 h-3 shrink-0" />
                <span>{status.hours}</span>
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Tutup menu WhatsApp"
              className="w-7 h-7 rounded-lg bg-purple-50 hover:bg-purple-100 text-[#4b3f6b] flex items-center justify-center"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-1.5">
            {STORE_CONFIG.whatsappAdmins.map((admin) => (
              <a
                key={admin.id}
                href={buildWhatsAppAskUrl(undefined, admin.id)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="btn-bounce flex items-center justify-between gap-2 w-full px-3 py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 text-emerald-900 transition-colors"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-7 h-7 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                    <BrandSocialIcon name="whatsapp" className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold leading-tight">
                      Admin {admin.name}
                    </p>
                    <p className="tabular-nums text-[11px] font-semibold text-emerald-700">
                      {admin.display}
                    </p>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label="Tanya Admin via WhatsApp"
        className="glow-btn-whatsapp btn-bounce inline-flex items-center gap-2 h-12 px-4 rounded-full font-display font-semibold text-sm text-white whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
      >
        <BrandSocialIcon name="whatsapp" className="w-5 h-5 shrink-0" />
        <span>Tanya Admin</span>
      </button>
    </div>
  );
}
