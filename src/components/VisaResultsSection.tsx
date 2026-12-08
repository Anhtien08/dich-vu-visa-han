import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  VISA_GRANT_RESULTS,
  VisaGrantCategory,
  VisaGrantResult,
} from '../data/visaData';

const CATEGORY_FILTERS: Array<{
  key: VisaGrantCategory;
  label: string;
}> = [
  { key: 'all', label: 'Tất cả' },
  { key: 'multi-10', label: 'Visa 10 năm' },
  { key: 'multi-3-5', label: 'Visa 3–5 năm' },
  { key: 'single-3m', label: 'Visa 3 tháng' },
];

export function VisaResultsSection() {
  const [activeCategory, setActiveCategory] = useState<VisaGrantCategory>('all');
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(0);
  const lastTimestampRef = useRef<number | null>(null);

  const filteredResults = useMemo(() => {
    if (activeCategory === 'all') return VISA_GRANT_RESULTS;
    return VISA_GRANT_RESULTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  // Repeat items inside one unit so even small filtered subsets overflow the viewport smoothly
  const unitResults = useMemo(() => {
    const repeats =
      filteredResults.length <= 2 ? 3 : filteredResults.length <= 4 ? 2 : 1;
    const expanded: Array<{ item: VisaGrantResult; isPrimary: boolean }> = [];
    for (let r = 0; r < repeats; r += 1) {
      for (const item of filteredResults) {
        expanded.push({ item, isPrimary: r === 0 });
      }
    }
    return expanded;
  }, [filteredResults]);

  const loopItems = useMemo(() => {
    return [
      ...unitResults.map((entry, idx) => ({
        ...entry,
        key: `copy-a-${entry.item.id}-${idx}`,
      })),
      ...unitResults.map((entry, idx) => ({
        ...entry,
        isPrimary: false,
        key: `copy-b-${entry.item.id}-${idx}`,
      })),
    ];
  }, [unitResults]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);
    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, []);

  const applyTransform = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const halfWidth = track.scrollWidth / 2;
    if (halfWidth > 0) {
      offsetRef.current =
        ((offsetRef.current % halfWidth) + halfWidth) % halfWidth;
    }
    track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
  }, []);

  // Reset track position when filter changes
  useEffect(() => {
    offsetRef.current = 0;
    lastTimestampRef.current = null;
    if (trackRef.current) {
      trackRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
  }, [activeCategory]);

  // Continuous 60fps compositor-only rotation loop
  useEffect(() => {
    const shouldAnimate =
      isPlaying &&
      !isHovered &&
      lightboxIndex === null &&
      !prefersReducedMotion;

    if (!shouldAnimate) {
      lastTimestampRef.current = null;
      return;
    }

    let rafId = 0;
    const speedPxPerSec = 42;

    const tick = (timestamp: number) => {
      if (lastTimestampRef.current !== null) {
        const elapsedSec = Math.min(
          (timestamp - lastTimestampRef.current) / 1000,
          0.1,
        );
        offsetRef.current += speedPxPerSec * elapsedSec;
        applyTransform();
      }
      lastTimestampRef.current = timestamp;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying, isHovered, lightboxIndex, prefersReducedMotion, applyTransform]);

  const stepCarousel = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const stepSize = firstCard ? firstCard.offsetWidth + 16 : 288;
    offsetRef.current += direction * stepSize;
    applyTransform();
  };

  // Keyboard navigation & scroll lock for Lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredResults.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredResults.length) % filteredResults.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, filteredResults.length]);

  const openResultLightbox = (resultId: string) => {
    const index = filteredResults.findIndex((item) => item.id === resultId);
    if (index >= 0) {
      setLightboxIndex(index);
    }
  };

  const activeLightboxItem =
    lightboxIndex !== null ? filteredResults[lightboxIndex] ?? null : null;

  return (
    <section
      id="ket-qua-visa"
      className="py-section bg-light-surface-container-lowest border-b border-light-outline-variant overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-lg flex flex-col gap-gutter-lg">
        {/* Header & Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <p className="font-mono text-mono-sm text-light-primary">
              03 · Kết quả visa thực tế
            </p>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Kết quả visa Hàn Quốc nhà Visa5S
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Tổng hợp thông báo cấp visa (Visa Grant Notice) thực tế cho khách hàng diện du lịch 3 tháng, 3 năm, 5 năm và 10 năm tại LSQ TP.HCM và ĐSQ Hà Nội. Nhấn vào từng ảnh để xem rõ chi tiết.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => stepCarousel(-1)}
              aria-label="Xem kết quả trước"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                chevron_left
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-pressed={!isPlaying}
              className="inline-flex items-center justify-center gap-1.5 px-4 h-11 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-primary hover:bg-light-surface-container font-label text-label-md transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {isPlaying && !prefersReducedMotion ? 'pause' : 'play_arrow'}
              </span>
              <span>
                {isPlaying && !prefersReducedMotion ? 'Tạm dừng' : 'Xoay vòng'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => stepCarousel(1)}
              aria-label="Xem kết quả tiếp theo"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                chevron_right
              </span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Lọc kết quả visa theo loại"
          className="flex flex-wrap items-center gap-2"
        >
          {CATEGORY_FILTERS.map((filter) => {
            const isSelected = activeCategory === filter.key;
            return (
              <button
                key={filter.key}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(filter.key)}
                className={`inline-flex items-center px-4 py-2 min-h-[40px] rounded-lg border font-label text-label-md transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                  isSelected
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-low text-light-on-surface-variant border-light-outline-variant hover:text-light-on-surface'
                }`}
              >
                <span>{filter.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Infinite Rotating Track */}
      <div
        className="relative mt-gutter-lg"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocusCapture={() => setIsHovered(true)}
        onBlurCapture={() => setIsHovered(false)}
      >
        {/* Subtle side gradients on wider screens */}
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute inset-y-0 left-0 w-16 z-10 bg-gradient-to-r from-light-surface-container-lowest to-transparent"
        />
        <div
          aria-hidden="true"
          className="hidden md:block pointer-events-none absolute inset-y-0 right-0 w-16 z-10 bg-gradient-to-l from-light-surface-container-lowest to-transparent"
        />

        <div className="overflow-hidden px-page-margin md:px-0">
          <div
            ref={trackRef}
            className="flex items-stretch gap-4 w-max will-change-transform"
          >
            {loopItems.map(({ item, isPrimary, key }) => {
              const hasError = Boolean(failedImages[item.id]);
              return (
                <article
                  key={key}
                  aria-hidden={!isPrimary}
                  className="w-[240px] sm:w-[272px] shrink-0 flex flex-col rounded-lg border border-light-outline-variant bg-light-surface-container-low overflow-hidden"
                >
                  <button
                    type="button"
                    tabIndex={isPrimary ? 0 : -1}
                    onClick={() => openResultLightbox(item.id)}
                    aria-label={`Phóng to ${item.title} (${item.meta})`}
                    className="group relative w-full text-left flex flex-col flex-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-light-primary"
                  >
                    <div className="relative w-full aspect-[3/4] bg-light-surface-container-lowest overflow-hidden border-b border-light-outline-variant">
                      {hasError ? (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-2 p-gutter-md text-center bg-light-surface-container">
                          <span
                            className="material-symbols-outlined text-light-primary text-[32px]"
                            aria-hidden="true"
                          >
                            description
                          </span>
                          <span className="font-title text-title-md text-light-on-surface">
                            {item.title}
                          </span>
                        </div>
                      ) : (
                        <img
                          src={item.src}
                          alt={item.alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [item.id]: true,
                            }))
                          }
                          className="w-full h-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.02]"
                        />
                      )}
                      <span
                        aria-hidden="true"
                        className="absolute bottom-2.5 right-2.5 inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest/90 text-light-primary border border-light-outline-variant opacity-90 group-hover:opacity-100 transition-opacity"
                      >
                        <span className="material-symbols-outlined text-[18px]">
                          zoom_in
                        </span>
                      </span>
                    </div>

                    <div className="p-gutter-md flex flex-col gap-1">
                      <h3 className="font-title text-title-md text-light-on-surface line-clamp-1">
                        {item.title}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums line-clamp-1">
                        {item.meta}
                      </p>
                    </div>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Preview Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-page-margin md:p-gutter-xl"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[92vh] rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col overflow-hidden"
          >
            <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between gap-gutter-md">
              <div className="min-w-0">
                <h3 className="font-title text-title-md text-light-on-surface truncate">
                  {activeLightboxItem.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant tabular-nums">
                  {activeLightboxItem.meta} · {lightboxIndex + 1}/
                  {filteredResults.length}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Đóng xem ảnh"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="flex-1 overflow-auto bg-light-surface-container-low p-gutter-md flex items-center justify-center">
              <img
                src={activeLightboxItem.src}
                alt={activeLightboxItem.alt}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto max-w-full object-contain rounded-md border border-light-outline-variant"
              />
            </div>

            <div className="px-gutter-lg py-3 border-t border-light-outline-variant flex items-center justify-between gap-gutter-md">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + filteredResults.length) %
                      filteredResults.length,
                  )
                }
                className="inline-flex items-center gap-1 px-4 py-2 min-h-[44px] rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary font-label text-label-md cursor-pointer whitespace-nowrap"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_left
                </span>
                <span>Ảnh trước</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % filteredResults.length)
                }
                className="inline-flex items-center gap-1 px-4 py-2 min-h-[44px] rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary font-label text-label-md cursor-pointer whitespace-nowrap"
              >
                <span>Ảnh tiếp</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
