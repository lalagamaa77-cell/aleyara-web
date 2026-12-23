import { useState } from 'react';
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
  const [customImgFailed, setCustomImgFailed] = useState(false);

  const sizeClass =
    size === 'sm'
      ? 'w-10 h-10 text-xs'
      : size === 'lg'
        ? 'w-14 h-14 text-base'
        : 'w-12 h-12 text-sm';

  const iconSizeClass =
    size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-7 h-7' : 'w-6 h-6';

  const simpleIcon = simpleIconKey ? SIMPLE_ICON_MAP[simpleIconKey] : undefined;

  if (!customImgFailed) {
    return (
      <div
        className={`relative shrink-0 rounded-full overflow-hidden flex items-center justify-center shadow-sm ${sizeClass}`}
        style={{ backgroundColor: simpleIcon ? '#FFFFFF' : brandColor }}
      >
        <img
          src={`/logos/${slug}.png`}
          alt={`Logo ${name}`}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain p-1.5"
          onError={() => setCustomImgFailed(true)}
        />
      </div>
    );
  }

  if (simpleIcon) {
    const hex = `#${simpleIcon.hex}`;
    const isVeryDark = simpleIcon.hex.toLowerCase() === '000000';
    return (
      <div
        className={`shrink-0 rounded-full flex items-center justify-center shadow-sm ring-1 ring-black/5 bg-white ${sizeClass}`}
        aria-label={`Logo ${name}`}
      >
        <svg
          role="img"
          viewBox="0 0 24 24"
          fill={isVeryDark ? '#111111' : hex}
          className={iconSizeClass}
          aria-hidden="true"
        >
          <path d={simpleIcon.path} />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`shrink-0 rounded-full flex items-center justify-center font-display font-bold tracking-tight shadow-sm ring-2 ring-white/80 select-none ${sizeClass}`}
      style={{ backgroundColor: brandColor, color: textColor }}
      aria-label={`Logo ${name}`}
    >
      {initials}
    </div>
  );
}
