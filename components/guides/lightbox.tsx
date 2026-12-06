import Image from 'next/image';
import { useEffect } from 'react';
import type { Photo } from '../../lib/guides';

type Props = {
  photos: Photo[];
  basePath: string;
  index: number | null;
  onChange: (index: number | null) => void;
  /** Colours and fonts, so each city's viewer matches its page. */
  backdrop: string;
  accent: string;
  captionClassName?: string;
};

/** Full-screen photo viewer: click, arrows or swipe-free keys to move, Esc to close. */
export default function Lightbox({
  photos,
  basePath,
  index,
  onChange,
  backdrop,
  accent,
  captionClassName = '',
}: Props) {
  const open = index !== null;
  const count = photos.length;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onChange(null);
      if (event.key === 'ArrowRight') onChange(((index ?? 0) + 1) % count);
      if (event.key === 'ArrowLeft') onChange(((index ?? 0) - 1 + count) % count);
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open, index, count, onChange]);

  if (index === null) return null;
  const photo = photos[index];

  const button =
    'grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white/10 text-xl text-white transition-colors hover:bg-white/25';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 p-4 sm:p-8"
      style={{ background: backdrop }}
      onClick={() => onChange(null)}
    >
      <button
        type="button"
        aria-label="Close"
        className={`${button} absolute right-4 top-4`}
        onClick={() => onChange(null)}
      >
        ×
      </button>

      <div
        className="flex w-full max-w-5xl items-center gap-3"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Previous photo"
          className={`${button} hidden sm:grid`}
          onClick={() => onChange((index - 1 + count) % count)}
        >
          ‹
        </button>
        <div className="relative h-[75vh] flex-1">
          <Image
            quality={90}
            key={photo.src}
            src={`${basePath}/${photo.src}`}
            alt={photo.caption}
            fill
            sizes="100vw"
            className="object-contain"
            priority
          />
        </div>
        <button
          type="button"
          aria-label="Next photo"
          className={`${button} hidden sm:grid`}
          onClick={() => onChange((index + 1) % count)}
        >
          ›
        </button>
      </div>

      <div
        className="flex items-center gap-4 text-white"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Previous photo"
          className={`${button} sm:hidden`}
          onClick={() => onChange((index - 1 + count) % count)}
        >
          ‹
        </button>
        <p className={`text-center text-sm ${captionClassName}`}>
          {photo.caption}
          <span className="ml-3 text-xs opacity-70" style={{ color: accent }}>
            {index + 1} / {count}
          </span>
        </p>
        <button
          type="button"
          aria-label="Next photo"
          className={`${button} sm:hidden`}
          onClick={() => onChange((index + 1) % count)}
        >
          ›
        </button>
      </div>
    </div>
  );
}
