import { useId } from 'react';
import {
  siApplemusic,
  siClaude,
  siDeepl,
  siDuolingo,
  siGooglegemini,
  siGrammarly,
  siHbomax,
  siNetflix,
  siPicsart,
  siSpotify,
  siX,
  siWhatsapp,
  siYoutube,
  siZoom,
  type SimpleIcon,
} from 'simple-icons';
import { CUSTOM_APP_ART } from './AppBrandArt';

const SIMPLE_ICON_MAP: Record<string, SimpleIcon> = {
  siClaude,
  siGooglegemini,
  siGrammarly,
  siDeepl,
  siDuolingo,
  siNetflix,
  siYoutube,
  siHbomax,
  siPicsart,
  siSpotify,
  siApplemusic,
  siZoom,
};

// Full-color authentic app icon backdrops for the 12 official Simple Icons
const SIMPLE_ICON_STYLE: Record<string, { bg: string; fg: string }> = {
  siClaude: { bg: 'linear-gradient(135deg, #d97757 0%, #c25e3e 100%)', fg: '#FFFFFF' },
  siGooglegemini: { bg: 'linear-gradient(135deg, #4285f4 0%, #9b72cb 55%, #d96570 100%)', fg: '#FFFFFF' },
  siGrammarly: { bg: 'linear-gradient(135deg, #15c39a 0%, #0e9f7d 100%)', fg: '#FFFFFF' },
  siDeepl: { bg: 'linear-gradient(135deg, #0f2b46 0%, #164e7a 100%)', fg: '#FFFFFF' },
  siDuolingo: { bg: 'linear-gradient(135deg, #58cc02 0%, #46a302 100%)', fg: '#FFFFFF' },
  siNetflix: { bg: 'linear-gradient(135deg, #141414 0%, #000000 100%)', fg: '#E50914' },
  siYoutube: { bg: 'linear-gradient(135deg, #ff0000 0%, #dc2626 100%)', fg: '#FFFFFF' },
  siHbomax: { bg: 'linear-gradient(135deg, #5822b4 0%, #1c0f4d 100%)', fg: '#FFFFFF' },
  siPicsart: { bg: 'linear-gradient(135deg, #c209c1 0%, #ff1e7a 100%)', fg: '#FFFFFF' },
  siSpotify: { bg: 'linear-gradient(135deg, #1db954 0%, #158f40 100%)', fg: '#FFFFFF' },
  siApplemusic: { bg: 'linear-gradient(135deg, #fa2d48 0%, #fb5c74 100%)', fg: '#FFFFFF' },
  siZoom: { bg: 'linear-gradient(135deg, #2d8cff 0%, #0b5cff 100%)', fg: '#FFFFFF' },
};

export function BrandSocialIcon({
  name,
  className = 'w-4 h-4',
}: {
  name: 'x' | 'whatsapp';
  className?: string;
}) {
  const icon = name === 'x' ? siX : siWhatsapp;
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d={icon.path} />
    </svg>
  );
}

interface AppLogoProps {
  slug: string;
  name: string;
  brandColor: string;
  textColor?: string;
  initials: string;
  simpleIconKey?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function AppLogo({
  slug,
  name,
  brandColor,
  textColor = '#FFFFFF',
  initials,
  simpleIconKey,
  size = 'md',
}: AppLogoProps) {
  const uid = useId().replace(/:/g, '');

  const sizeClass =
    size === 'sm'
      ? 'w-10 h-10 rounded-[12px] text-xs'
      : size === 'lg'
        ? 'w-14 h-14 rounded-[18px] text-base'
        : 'w-12 h-12 rounded-[15px] text-sm';

  const iconSizeClass =
    size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-8 h-8' : 'w-6.5 h-6.5';

  const simpleIcon = simpleIconKey ? SIMPLE_ICON_MAP[simpleIconKey] : undefined;
  const simpleStyle = simpleIconKey ? SIMPLE_ICON_STYLE[simpleIconKey] : undefined;

  if (simpleIcon) {
    const bg = simpleStyle?.bg ?? '#FFFFFF';
    const fg = simpleStyle?.fg ?? `#${simpleIcon.hex}`;
    return (
      <div
        className={`relative shrink-0 flex items-center justify-center shadow-sm ring-1 ring-black/10 overflow-hidden ${sizeClass}`}
        style={{ background: bg }}
        aria-label={`Logo ${name}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/20 to-transparent"
        />
        <svg
          role="img"
          viewBox="0 0 24 24"
          fill={fg}
          className={`relative z-10 ${iconSizeClass}`}
          aria-hidden="true"
        >
          <path d={simpleIcon.path} />
        </svg>
      </div>
    );
  }

  const customArt = CUSTOM_APP_ART[slug];
  if (customArt) {
    return (
      <div
        className={`relative shrink-0 flex items-center justify-center shadow-sm ring-1 ring-black/10 overflow-hidden ${sizeClass}`}
        style={{ background: customArt.background }}
        aria-label={`Logo ${name}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/18 to-transparent"
        />
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          {customArt.render(uid)}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`shrink-0 flex items-center justify-center font-display font-bold tracking-tight shadow-sm ring-2 ring-white/80 select-none ${sizeClass}`}
      style={{ backgroundColor: brandColor, color: textColor }}
      aria-label={`Logo ${name}`}
    >
      {initials}
    </div>
  );
}
