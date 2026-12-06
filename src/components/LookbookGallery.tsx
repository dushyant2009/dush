import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_FILTERS,
  GALLERY_LOOKS,
  GalleryFilter,
  GalleryLook,
} from '../data/salonData';
import { SalonImage } from './SalonImage';

interface LookbookGalleryProps {
  onBookLook: (serviceId: string) => void;
}

export function LookbookGallery({ onBookLook }: LookbookGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('All Looks');
  const [lightboxLookId, setLightboxLookId] = useState<string | null>(null);

  const filteredLooks = useMemo(() => {
    if (activeFilter === 'All Looks') {
      return GALLERY_LOOKS;
    }
    return GALLERY_LOOKS.filter((look) => look.category === activeFilter);
  }, [activeFilter]);

  const activeLightboxIndex = useMemo(
    () => filteredLooks.findIndex((item) => item.id === lightboxLookId),
    [filteredLooks, lightboxLookId],
  );

  const activeLook: GalleryLook | null =
    activeLightboxIndex >= 0 ? filteredLooks[activeLightboxIndex] : null;

  useEffect(() => {
    if (!activeLook) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxLookId(null);
      } else if (event.key === 'ArrowRight' && filteredLooks.length > 1) {
        const nextIdx = (activeLightboxIndex + 1) % filteredLooks.length;
        setLightboxLookId(filteredLooks[nextIdx].id);
      } else if (event.key === 'ArrowLeft' && filteredLooks.length > 1) {
        const prevIdx = (activeLightboxIndex - 1 + filteredLooks.length) % filteredLooks.length;
        setLightboxLookId(filteredLooks[prevIdx].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLook, activeLightboxIndex, filteredLooks]);

  return (
    <section id="gallery" className="border-b border-[#E5DCCD] bg-[#FAF7F2] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-[#9E7630]">
              Runway &amp; Studio Lookbook
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1C1714] sm:text-4xl">
              Real transformations from our styling chairs
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Lookbook gallery filters"
            className="flex flex-wrap items-center gap-2"
          >
            {GALLERY_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7630] ${
                    isActive
                      ? 'bg-[#1C1714] text-[#FAF7F2]'
                      : 'border border-[#E5DCCD] bg-[#FFFDF9] text-[#665D52] hover:border-[#9E7630] hover:text-[#1C1714]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Photo Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredLooks.map((look) => (
            <button
              key={look.id}
              type="button"
              onClick={() => setLightboxLookId(look.id)}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E5DCCD] bg-[#FFFDF9] text-left transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7630]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1EAE0]">
                <SalonImage
                  src={look.imageSrc}
                  alt={`${look.title} — ${look.technique}`}
                  fallbackLabel={look.title}
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1C1714]/80 text-[#FAF7F2] opacity-0 transition-opacity duration-150 group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs text-[#665D52]">
                    <span>{look.category}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{look.stylist}</span>
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#1C1714]">
                    {look.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#665D52]">{look.technique}</p>
                </div>

                <p className="mt-4 text-xs font-semibold text-[#9E7630] group-hover:underline">
                  View look details
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      {activeLook && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLook.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1714]/85 p-4 backdrop-blur-xs sm:p-6"
          onClick={() => setLightboxLookId(null)}
        >
          <div
            className="relative grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-xl border border-[#E5DCCD]/30 bg-[#FFFDF9] md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxLookId(null)}
              aria-label="Close lookbook preview"
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1C1714] text-[#FAF7F2] transition-colors hover:bg-[#9E7630] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[4/3] bg-[#F1EAE0] md:col-span-7 md:aspect-auto md:min-h-[440px]">
              <SalonImage
                src={activeLook.imageSrc}
                alt={activeLook.title}
                fallbackLabel={activeLook.title}
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-5">
              <div>
                <p className="text-xs font-medium text-[#9E7630]">{activeLook.category}</p>
                <h3 className="mt-2 font-display text-3xl font-semibold text-[#1C1714]">
                  {activeLook.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#665D52]">
                  {activeLook.technique}
                </p>

                <dl className="mt-6 space-y-3 border-t border-[#E5DCCD] pt-5 text-sm">
                  <div>
                    <dt className="text-xs text-[#665D52]">Lead Artist</dt>
                    <dd className="font-medium text-[#1C1714]">{activeLook.stylist}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 space-y-4">
                <button
                  type="button"
                  onClick={() => {
                    const serviceId = activeLook.linkedServiceId;
                    setLightboxLookId(null);
                    onBookLook(serviceId);
                  }}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#1C1714] px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] transition-colors duration-150 hover:bg-[#9E7630] cursor-pointer"
                >
                  Book This Look
                </button>

                {filteredLooks.length > 1 && (
                  <div className="flex items-center justify-between border-t border-[#E5DCCD] pt-3">
                    <button
                      type="button"
                      onClick={() => {
                        const prevIdx =
                          (activeLightboxIndex - 1 + filteredLooks.length) %
                          filteredLooks.length;
                        setLightboxLookId(filteredLooks[prevIdx].id);
                      }}
                      className="inline-flex min-h-[40px] items-center gap-1 text-xs font-semibold text-[#665D52] hover:text-[#1C1714] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      <span>Previous</span>
                    </button>
                    <span className="text-xs text-[#665D52] tabular-nums">
                      {activeLightboxIndex + 1} / {filteredLooks.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const nextIdx = (activeLightboxIndex + 1) % filteredLooks.length;
                        setLightboxLookId(filteredLooks[nextIdx].id);
                      }}
                      className="inline-flex min-h-[40px] items-center gap-1 text-xs font-semibold text-[#665D52] hover:text-[#1C1714] cursor-pointer"
                    >
                      <span>Next</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
