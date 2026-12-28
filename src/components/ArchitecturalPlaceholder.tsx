import { useState } from 'react';
import { PREVIEW_IMAGES, type SceneVariant } from '../data/arkaData';

interface SceneBackdropProps {
  variant: SceneVariant | 'closing';
  className?: string;
}

const SCENE_IMAGE_MAP: Record<SceneVariant | 'closing', { src: string; alt: string; position: string }> = {
  exterior: {
    src: PREVIEW_IMAGES.heroFinished,
    alt: 'Completed contemporary building facade at dusk (concept preview)',
    position: 'object-center',
  },
  entrance: {
    src: PREVIEW_IMAGES.entrance,
    alt: 'Architectural entrance canopy with cedar timber soffit and stone walls (concept preview)',
    position: 'object-center',
  },
  interior: {
    src: PREVIEW_IMAGES.interior,
    alt: 'Minimalist interior fit-out with glass partitions and warm daylight (concept preview)',
    position: 'object-center',
  },
  rooftop: {
    src: PREVIEW_IMAGES.rooftop,
    alt: 'Contemporary rooftop terrace overlooking the skyline at sunset (concept preview)',
    position: 'object-center',
  },
  closing: {
    src: PREVIEW_IMAGES.rooftop,
    alt: 'Twilight skyline view from a finished architectural rooftop terrace (concept preview)',
    position: 'object-bottom',
  },
};

export function SceneBackdrop({ variant, className = '' }: SceneBackdropProps) {
  const [failed, setFailed] = useState(false);
  const media = SCENE_IMAGE_MAP[variant];

  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[radial-gradient(ellipse_at_60%_20%,#3E4656_0%,#242A35_60%,#181C24_100%)] ${className}`}
    >
      {!failed && (
        <img
          src={media.src}
          alt={media.alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${media.position}`}
        />
      )}

      {/* Measured contrast scrim for crisp bottom-left serif headlines */}
      <div
        aria-hidden="true"
        className={
          variant === 'closing'
            ? 'absolute inset-0 bg-[#171B23]/62'
            : 'absolute inset-0 bg-gradient-to-t from-[#161A22]/88 via-[#161A22]/32 to-[#161A22]/34'
        }
      />
      {variant !== 'closing' && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#161A22]/60 via-transparent to-transparent"
        />
      )}
    </div>
  );
}

interface GalleryPlaceholderProps {
  tone: 'navy' | 'sand' | 'slate' | 'warm' | 'charcoal' | 'stone';
  drawing: 'elevation' | 'section' | 'grid' | 'interior' | 'detail' | 'plan';
  label: string;
  ratio: string;
  image?: string;
  imagePosition?: string;
  alt?: string;
}

export function GalleryPlaceholder({
  tone,
  label,
  ratio,
  image,
  imagePosition = 'object-center',
  alt,
}: GalleryPlaceholderProps) {
  const [failed, setFailed] = useState(false);

  const fallbackBg: Record<GalleryPlaceholderProps['tone'], string> = {
    navy: 'bg-[#2C3340]',
    sand: 'bg-[#E6DFD3]',
    slate: 'bg-[#3C4454]',
    warm: 'bg-[#DDD3C3]',
    charcoal: 'bg-[#242933]',
    stone: 'bg-[#D5CEC2]',
  };

  return (
    <div className={`relative h-full w-full overflow-hidden ${fallbackBg[tone]}`}>
      {image && !failed && (
        <img
          src={image}
          alt={alt ?? `${label} concept preview photograph`}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imagePosition} transition-transform duration-700 ease-out group-hover:scale-105`}
        />
      )}

      {/* Subtle bottom scrim so honest preview caption stays readable on bright or dark photos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#161A22]/78 via-[#161A22]/32 to-transparent"
      />

      <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 flex items-end justify-between gap-4 text-[#FAF8F4]">
        <div className="text-[11px] md:text-[12px] tracking-[0.06em] text-[#FAF8F4]/86">
          <span className="font-medium">Preview image</span>
          <span className="mx-2 opacity-55" aria-hidden="true">·</span>
          <span>{label}</span>
        </div>
        <span className="text-[11px] tracking-[0.05em] tabular-nums shrink-0 text-[#FAF8F4]/72">
          {ratio}
        </span>
      </div>
    </div>
  );
}
