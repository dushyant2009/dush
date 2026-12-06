import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/salonData';
import { SalonImage } from './SalonImage';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

const STUDIO_HIGHLIGHTS = [
  { metric: '4.9 / 5', label: 'Verified Guest Rating', detail: 'Across 1,420+ visits' },
  { metric: '12+', label: 'Master Stylists', detail: 'Runway & Bridal Trained' },
  { metric: '4 Studios', label: 'Flagship Locations', detail: 'Mumbai · Bengaluru · Delhi · Hyd' },
  { metric: '100%', label: 'Ammonia-Free Color', detail: 'Botanical Bond Care' },
];

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  return (
    <section id="top" className="border-b border-[#E5DCCD] bg-[#FAF7F2]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-5 py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#9E7630]">
                Mumbai · Bengaluru · New Delhi · Hyderabad
              </p>

              <h1 className="mt-4 font-display text-4xl leading-[1.08] font-semibold tracking-tight text-[#1C1714] sm:text-5xl lg:text-[3.4rem]">
                Precision hair artistry in a quiet ivory sanctuary
              </h1>

              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#665D52]">
                Runway-trained stylists, sunlit balayage colourists, and botanical keratin rituals
                tailored to Indian hair textures—available for instant online booking across our
                four metro studios.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={onOpenBooking}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#1C1714] px-6 py-3 text-sm font-semibold text-[#FAF7F2] transition-colors duration-150 hover:bg-[#9E7630] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9E7630]"
              >
                <span>Book Appointment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#services"
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-[#1C1714] underline decoration-[#C69C53] underline-offset-4 transition-colors duration-150 hover:text-[#9E7630] whitespace-nowrap shrink-0"
              >
                Explore Services Menu
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-72 overflow-hidden rounded-xl border border-[#E5DCCD] bg-[#F1EAE0] sm:h-96 lg:h-full lg:min-h-[430px]">
              <SalonImage
                src={HERO_IMAGE}
                alt="Aurelia Hair and Beauty sunlit ivory styling studio with champagne gold mirrors and travertine counters"
                fallbackLabel="Aurelia Flagship Salon Atelier"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column highlights strip below the hero split */}
        <div className="mt-12 grid grid-cols-2 divide-y divide-[#E5DCCD] border-t border-[#E5DCCD] pt-8 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {STUDIO_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.label}
              className={`${idx === 0 ? 'sm:pr-6' : 'sm:px-6'} ${idx % 2 === 0 ? 'pr-4' : 'pl-4'} py-3 sm:py-0`}
            >
              <p className="font-display text-2xl font-semibold text-[#1C1714] tabular-nums sm:text-3xl">
                {item.metric}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#1C1714]">{item.label}</p>
              <p className="mt-0.5 text-xs text-[#665D52]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
