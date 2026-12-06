interface FooterProps {
  onOpenBooking: () => void;
}

export function Footer({ onOpenBooking }: FooterProps) {
  return (
    <footer className="bg-[#1C1714] text-[#FAF7F2]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 border-b border-[#FAF7F2]/15 pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-display text-3xl font-semibold tracking-tight text-[#FAF7F2]">
              Aurelia
            </p>
            <p className="mt-2 max-w-sm text-sm text-[#FAF7F2]/70">
              Precision haircuts, sunlit colour artistry, bridal styling, and botanical hair
              rituals across Mumbai, Bengaluru, New Delhi, and Hyderabad.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#FAF7F2]/80">
            <a href="#services" className="hover:text-[#C69C53] transition-colors">
              Services Menu
            </a>
            <a href="#gallery" className="hover:text-[#C69C53] transition-colors">
              Lookbook Gallery
            </a>
            <a href="#reviews" className="hover:text-[#C69C53] transition-colors">
              Client Reviews
            </a>
            <a href="#locations" className="hover:text-[#C69C53] transition-colors">
              Salon Locator
            </a>
            <button
              type="button"
              onClick={onOpenBooking}
              className="font-semibold text-[#C69C53] underline-offset-4 hover:underline cursor-pointer"
            >
              Book Appointment
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-[#FAF7F2]/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Aurelia Hair &amp; Beauty Studio. Client Demo Edition.</p>
          <p>Concierge Desk · +91 22 4890 3210 · Daily 10:00 AM – 9:00 PM</p>
        </div>
      </div>
    </footer>
  );
}
