import { useState } from 'react';
import { Plane } from 'lucide-react';

interface AirportPhotoProps {
  src: string;
  alt: string;
  aspectClass?: string;
  wayfindingCode?: string;
  caption?: string;
  darkSurface?: boolean;
  compact?: boolean;
  hideFallbackText?: boolean;
  className?: string;
}

/**
 * Renders a local airport photograph with explicit aspect ratio.
 * Falls back cleanly to a calm civic architectural surface when local
 * preview files in /asset/ are absent in the sandbox.
 */
export function AirportPhoto({
  src,
  alt,
  aspectClass = 'aspect-[16/9]',
  wayfindingCode = 'SRG · TERMINAL',
  caption,
  darkSurface = false,
  compact = false,
  hideFallbackText = false,
  className = '',
}: AirportPhotoProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden border border-[#CBD5E1] rounded-sm ${
        darkSurface ? 'bg-[#0A2642]' : 'bg-[#EAEFF4]'
      } ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          role={hideFallbackText ? undefined : 'img'}
          aria-label={hideFallbackText ? undefined : alt}
          aria-hidden={hideFallbackText ? true : undefined}
          className={`flex h-full w-full flex-col ${
            compact ? 'items-center justify-center p-1.5' : 'justify-between p-5'
          } ${
            darkSurface
              ? 'bg-gradient-to-b from-[#083B6D] via-[#0B2D52] to-[#08213C] text-white'
              : 'bg-[#E8EEF4] text-[#0F2438]'
          }`}
        >
          {/* Subtle coastal/horizon divider line */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 bottom-1/3 h-px ${
              darkSurface ? 'bg-white/10' : 'bg-[#CBD5E1]'
            }`}
          />

          {!hideFallbackText && (
            <>
              <div
                className={`relative z-10 flex items-center justify-between gap-2 ${
                  compact ? '' : 'border-b border-current/15 pb-2'
                }`}
              >
                <span className="font-mono text-xs tracking-wider uppercase opacity-80">
                  {wayfindingCode}
                </span>
                {!compact && (
                  <Plane className="h-4 w-4 opacity-70" strokeWidth={1.75} aria-hidden="true" />
                )}
              </div>

              {!compact && (
                <div className="relative z-10 mt-auto pt-4">
                  <p className="text-sm font-medium leading-snug">{caption || alt}</p>
                  <p className="mt-1 font-mono text-[11px] opacity-65">
                    6°58′21″S · 110°22′31″E · RWY 13/31
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}

interface AirlineLogoProps {
  src: string;
  name: string;
  code: string;
  className?: string;
}

/**
 * Renders airline logo from /pswt/ or /pswt2/ with object-contain and clean breathing room.
 * Falls back to crisp typographic IATA plate if image asset is absent.
 */
export function AirlineLogo({ src, name, code, className = '' }: AirlineLogoProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`flex items-center justify-center border border-[#E2E8F0] bg-white rounded-sm px-2 py-1.5 ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={`Logo ${name}`}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="max-h-full max-w-full object-contain"
        />
      ) : (
        <div
          aria-label={`Logo ${name}`}
          className="flex flex-col items-center justify-center text-center leading-none"
        >
          <span className="font-mono text-sm font-semibold tracking-wider text-[#0866B3]">
            {code}
          </span>
          <span className="mt-0.5 text-[10px] font-medium text-[#4B5E71] line-clamp-1">
            {name}
          </span>
        </div>
      )}
    </div>
  );
}

interface BrandLogoProps {
  primarySrc: string;
  fallbackSrc?: string;
  alt: string;
  fallbackText: string;
  className?: string;
}

export function BrandLogo({
  primarySrc,
  fallbackSrc,
  alt,
  fallbackText,
  className = 'h-8 w-auto',
}: BrandLogoProps) {
  const [src, setSrc] = useState(primarySrc);
  const [failedAll, setFailedAll] = useState(false);

  if (failedAll) {
    return (
      <span className="font-semibold tracking-tight text-[#0F2438] whitespace-nowrap">
        {fallbackText}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => {
        if (fallbackSrc && src !== fallbackSrc) {
          setSrc(fallbackSrc);
        } else {
          setFailedAll(true);
        }
      }}
      className={`${className} object-contain`}
    />
  );
}
