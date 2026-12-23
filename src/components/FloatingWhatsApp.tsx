import { buildWhatsAppAskUrl } from '../utils/format';
import { BrandSocialIcon } from './AppLogo';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppAskUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Tanya Admin via WhatsApp"
      className="glow-btn-whatsapp btn-bounce fixed right-4 bottom-24 md:right-6 md:bottom-6 z-30 inline-flex items-center gap-2 h-12 px-4 rounded-full font-display font-semibold text-sm text-white whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
    >
      <BrandSocialIcon name="whatsapp" className="w-5 h-5 shrink-0" />
      <span>Tanya Admin</span>
    </a>
  );
}
