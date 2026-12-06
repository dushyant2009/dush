import { useMemo, useState } from 'react';
import { Check, Plus, Search, X } from 'lucide-react';
import {
  formatInr,
  SALON_SERVICES,
  SalonService,
  SERVICE_CATEGORIES,
  ServiceCategory,
} from '../data/salonData';

interface ServicesMenuProps {
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
  onOpenBooking: () => void;
}

export function ServicesMenu({
  selectedServiceIds,
  onToggleService,
  onOpenBooking,
}: ServicesMenuProps) {
  const [activeCategory, setActiveCategory] = useState<'All Services' | ServiceCategory>(
    'All Services',
  );
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SALON_SERVICES.filter((srv) => {
      const matchesCategory =
        activeCategory === 'All Services' || srv.category === activeCategory;
      const matchesQuery =
        !q ||
        srv.name.toLowerCase().includes(q) ||
        srv.description.toLowerCase().includes(q) ||
        srv.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const selectedSummary = useMemo(() => {
    const chosen = SALON_SERVICES.filter((s) => selectedServiceIds.includes(s.id));
    return {
      count: chosen.length,
      totalMins: chosen.reduce((sum, s) => sum + s.durationMins, 0),
      totalInr: chosen.reduce((sum, s) => sum + s.priceInr, 0),
    };
  }, [selectedServiceIds]);

  return (
    <section id="services" className="border-b border-[#E5DCCD] bg-[#FFFDF9] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-[#9E7630]">
              Curated Treatment Menu
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1C1714] sm:text-4xl">
              Haircuts, colour artistry &amp; restorative rituals
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#665D52]">
              Select any treatment below to build your appointment bag. Transparent pricing
              includes consultation, wash, and finishing blow-dry.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#665D52]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search balayage, keratin, cut..."
              aria-label="Search salon services"
              className="h-11 w-full rounded-md border border-[#E5DCCD] bg-[#FAF7F2] pr-9 pl-10 text-sm text-[#1C1714] placeholder:text-[#665D52]/70 focus:border-[#9E7630] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear service search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#665D52] hover:text-[#1C1714] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Interactive Category Tabs */}
        <div
          role="tablist"
          aria-label="Service categories"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] rounded-md px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7630] ${
                  isActive
                    ? 'bg-[#1C1714] text-[#FAF7F2]'
                    : 'border border-[#E5DCCD] bg-[#FAF7F2] text-[#665D52] hover:border-[#9E7630] hover:text-[#1C1714]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Service Grid */}
        {filteredServices.length === 0 ? (
          <div className="mt-8 rounded-xl border border-[#E5DCCD] bg-[#FAF7F2] p-10 text-center">
            <p className="font-display text-xl font-medium text-[#1C1714]">
              No matching treatments found
            </p>
            <p className="mt-1.5 text-sm text-[#665D52]">
              Try clearing your search term or switching back to all service categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('All Services');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex min-h-[40px] items-center rounded-md border border-[#E5DCCD] bg-[#FFFDF9] px-4 py-2 text-xs font-semibold text-[#1C1714] hover:border-[#9E7630] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredServices.map((service: SalonService) => {
              const isSelected = selectedServiceIds.includes(service.id);
              return (
                <article
                  key={service.id}
                  className={`flex flex-col justify-between rounded-xl border p-6 transition-colors duration-150 ${
                    isSelected
                      ? 'border-[#9E7630] bg-[#FAF7F2]'
                      : 'border-[#E5DCCD] bg-[#FAF7F2]/60 hover:bg-[#FAF7F2]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-[#665D52]">
                          <span>{service.category}</span>
                          <span aria-hidden="true"> · </span>
                          <span className="tabular-nums">{service.durationMins} min</span>
                          {service.featured && (
                            <>
                              <span aria-hidden="true"> · </span>
                              <span className="font-medium text-[#9E7630]">Signature</span>
                            </>
                          )}
                        </p>
                        <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#1C1714]">
                          {service.name}
                        </h3>
                      </div>

                      <p className="text-base font-semibold text-[#1C1714] tabular-nums whitespace-nowrap shrink-0">
                        {formatInr(service.priceInr)}
                      </p>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#665D52]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E5DCCD]/80 pt-4">
                    <span className="text-xs text-[#665D52]">
                      Includes consultation &amp; wash
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleService(service.id)}
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-md px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7630] ${
                        isSelected
                          ? 'bg-[#9E7630] text-[#FAF7F2] hover:bg-[#856124]'
                          : 'border border-[#1C1714]/25 bg-[#FFFDF9] text-[#1C1714] hover:border-[#1C1714] hover:bg-[#1C1714] hover:text-[#FAF7F2]'
                      }`}
                    >
                      {isSelected ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Add to Booking</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Contextual Booking Bag Bar */}
        {selectedSummary.count > 0 && (
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#9E7630]/50 bg-[#F1EAE0] px-6 py-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-[#1C1714] tabular-nums">
                {selectedSummary.count}{' '}
                {selectedSummary.count === 1 ? 'treatment' : 'treatments'} selected ·{' '}
                {selectedSummary.totalMins} min · Estimated {formatInr(selectedSummary.totalInr)}
              </p>
              <p className="mt-0.5 text-xs text-[#665D52]">
                Choose your preferred studio, stylist, and time slot in the booking drawer.
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenBooking}
              className="inline-flex min-h-[40px] items-center rounded-md bg-[#1C1714] px-5 py-2 text-xs font-semibold text-[#FAF7F2] transition-colors duration-150 hover:bg-[#9E7630] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Proceed to Time Slot
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
