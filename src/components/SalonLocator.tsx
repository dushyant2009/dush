import { useMemo, useState } from 'react';
import { Clock, ExternalLink, MapPin, Phone, Search, X } from 'lucide-react';
import { SALON_BRANCHES, SalonBranch } from '../data/salonData';

interface SalonLocatorProps {
  selectedBranchId: string;
  onBookAtBranch: (branchId: string) => void;
}

const CITY_FILTERS: Array<'All Cities' | SalonBranch['city']> = [
  'All Cities',
  'Mumbai',
  'Bengaluru',
  'New Delhi',
  'Hyderabad',
];

export function SalonLocator({ selectedBranchId, onBookAtBranch }: SalonLocatorProps) {
  const [activeCity, setActiveCity] = useState<'All Cities' | SalonBranch['city']>('All Cities');
  const [query, setQuery] = useState('');

  const filteredBranches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SALON_BRANCHES.filter((branch) => {
      const matchesCity = activeCity === 'All Cities' || branch.city === activeCity;
      const matchesQuery =
        !q ||
        branch.name.toLowerCase().includes(q) ||
        branch.neighborhood.toLowerCase().includes(q) ||
        branch.city.toLowerCase().includes(q) ||
        branch.address.toLowerCase().includes(q);
      return matchesCity && matchesQuery;
    });
  }, [activeCity, query]);

  return (
    <section id="locations" className="border-b border-[#E5DCCD] bg-[#FAF7F2] py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-[#9E7630]">
              Salon Locator
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1C1714] sm:text-4xl">
              Visit an Aurelia studio near you
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#665D52]">
              Filter by city or neighbourhood to view studio hours, direct contact numbers, and
              Google Maps directions.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#665D52]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Bandra, Indiranagar..."
              aria-label="Search salon locations"
              className="h-11 w-full rounded-md border border-[#E5DCCD] bg-[#FFFDF9] pr-9 pl-10 text-sm text-[#1C1714] placeholder:text-[#665D52]/70 focus:border-[#9E7630] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear location search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#665D52] hover:text-[#1C1714] cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* City Tabs */}
        <div
          role="tablist"
          aria-label="Salon cities"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {CITY_FILTERS.map((city) => {
            const isActive = activeCity === city;
            return (
              <button
                key={city}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCity(city)}
                className={`min-h-[40px] rounded-md px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7630] ${
                  isActive
                    ? 'bg-[#1C1714] text-[#FAF7F2]'
                    : 'border border-[#E5DCCD] bg-[#FFFDF9] text-[#665D52] hover:border-[#9E7630] hover:text-[#1C1714]'
                }`}
              >
                {city}
              </button>
            );
          })}
        </div>

        {filteredBranches.length === 0 ? (
          <div className="mt-8 rounded-xl border border-[#E5DCCD] bg-[#FFFDF9] p-10 text-center">
            <p className="font-display text-xl font-medium text-[#1C1714]">
              No studio matches that neighbourhood
            </p>
            <p className="mt-1.5 text-sm text-[#665D52]">
              Reset the city filter or clear your search to view all four flagship studios.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCity('All Cities');
                setQuery('');
              }}
              className="mt-5 inline-flex min-h-[40px] items-center rounded-md border border-[#E5DCCD] bg-[#FAF7F2] px-4 py-2 text-xs font-semibold text-[#1C1714] hover:border-[#9E7630] cursor-pointer"
            >
              Show All Studios
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {filteredBranches.map((branch) => {
              const isCurrent = branch.id === selectedBranchId;
              return (
                <article
                  key={branch.id}
                  className={`flex flex-col justify-between rounded-xl border p-6 sm:p-7 transition-colors duration-150 ${
                    isCurrent
                      ? 'border-[#9E7630] bg-[#FFFDF9]'
                      : 'border-[#E5DCCD] bg-[#FFFDF9]'
                  }`}
                >
                  <div>
                    <p className="text-xs text-[#665D52]">
                      <span className="font-medium text-[#9E7630]">{branch.city}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{branch.neighborhood}</span>
                      {isCurrent && (
                        <>
                          <span aria-hidden="true"> · </span>
                          <span className="font-medium text-[#1C1714]">Selected Studio</span>
                        </>
                      )}
                    </p>

                    <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#1C1714]">
                      {branch.name}
                    </h3>

                    <dl className="mt-4 space-y-2.5 text-sm text-[#665D52]">
                      <div className="flex items-start gap-2.5">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9E7630]" aria-hidden="true" />
                        <dd>
                          <span className="text-[#1C1714]">{branch.address}</span>
                          <span className="block text-xs text-[#665D52]">{branch.landmark}</span>
                        </dd>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <Clock className="h-4 w-4 shrink-0 text-[#9E7630]" aria-hidden="true" />
                        <dd className="tabular-nums">{branch.hours}</dd>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <Phone className="h-4 w-4 shrink-0 text-[#9E7630]" aria-hidden="true" />
                        <dd>
                          <a
                            href={`tel:${branch.phone.replace(/\s+/g, '')}`}
                            className="text-[#1C1714] underline-offset-4 hover:text-[#9E7630] hover:underline tabular-nums"
                          >
                            {branch.phone}
                          </a>
                          <span className="text-xs text-[#665D52]">
                            {' '}
                            · Lead Stylist: {branch.leadStylist}
                          </span>
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E5DCCD] pt-5">
                    <button
                      type="button"
                      onClick={() => onBookAtBranch(branch.id)}
                      className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#1C1714] px-4 py-2 text-xs font-semibold text-[#FAF7F2] transition-colors duration-150 hover:bg-[#9E7630] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Book at This Studio
                    </button>

                    <a
                      href={branch.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#E5DCCD] bg-[#FAF7F2] px-4 py-2 text-xs font-semibold text-[#1C1714] transition-colors duration-150 hover:border-[#9E7630] hover:text-[#9E7630] whitespace-nowrap shrink-0"
                    >
                      <span>Get Directions</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
