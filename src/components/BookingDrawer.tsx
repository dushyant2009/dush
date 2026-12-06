import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Calendar, Check, CheckCircle2, Copy, MapPin, Plus, Trash2, X } from 'lucide-react';
import {
  formatInr,
  getUpcomingDates,
  SALON_BRANCHES,
  SALON_SERVICES,
  STYLIST_OPTIONS,
  TIME_SLOT_GROUPS,
} from '../data/salonData';

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedBranchId: string;
  onSelectBranch: (branchId: string) => void;
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
  onResetServices: () => void;
}

interface ConfirmedReceipt {
  bookingCode: string;
  branchName: string;
  branchAddress: string;
  dateLabel: string;
  slot: string;
  stylistName: string;
  guestName: string;
  guestPhone: string;
  services: Array<{ id: string; name: string; durationMins: number; priceInr: number }>;
  totalMins: number;
  totalInr: number;
}

type BookingStep = 1 | 2 | 3 | 4;

export function BookingDrawer({
  isOpen,
  onClose,
  selectedBranchId,
  onSelectBranch,
  selectedServiceIds,
  onToggleService,
  onResetServices,
}: BookingDrawerProps) {
  const upcomingDates = useMemo(() => getUpcomingDates(6), []);
  const [step, setStep] = useState<BookingStep>(1);
  const [selectedDateIso, setSelectedDateIso] = useState<string>(upcomingDates[0]?.iso ?? '');
  const [selectedSlot, setSelectedSlot] = useState<string>('11:30 AM');
  const [selectedStylistId, setSelectedStylistId] = useState<string>('any');
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestNotes, setGuestNotes] = useState('');
  const [formError, setFormError] = useState('');
  const [confirmedReceipt, setConfirmedReceipt] = useState<ConfirmedReceipt | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const activeBranch = useMemo(
    () => SALON_BRANCHES.find((b) => b.id === selectedBranchId) ?? SALON_BRANCHES[0],
    [selectedBranchId],
  );

  const selectedServices = useMemo(
    () => SALON_SERVICES.filter((s) => selectedServiceIds.includes(s.id)),
    [selectedServiceIds],
  );

  const totals = useMemo(
    () => ({
      mins: selectedServices.reduce((acc, s) => acc + s.durationMins, 0),
      inr: selectedServices.reduce((acc, s) => acc + s.priceInr, 0),
    }),
    [selectedServices],
  );

  const quickPickServices = useMemo(
    () => SALON_SERVICES.filter((s) => !selectedServiceIds.includes(s.id)).slice(0, 5),
    [selectedServiceIds],
  );

  if (!isOpen) return null;

  const handleConfirmSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedName = guestName.trim();
    const digitsOnlyPhone = guestPhone.replace(/\D/g, '');

    if (cleanedName.length < 2) {
      setFormError('Please enter your full name so our front desk can greet you.');
      return;
    }
    if (digitsOnlyPhone.length < 10) {
      setFormError('Please enter a valid 10-digit mobile number for slot confirmation.');
      return;
    }
    if (guestEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(guestEmail.trim())) {
      setFormError('Please enter a valid email address or leave it blank.');
      return;
    }

    setFormError('');
    const chosenDateObj =
      upcomingDates.find((d) => d.iso === selectedDateIso) ?? upcomingDates[0];
    const chosenStylist =
      STYLIST_OPTIONS.find((st) => st.id === selectedStylistId) ?? STYLIST_OPTIONS[0];
    const codeNumber = Math.floor(1000 + Math.random() * 9000);

    setConfirmedReceipt({
      bookingCode: `AUR-${codeNumber}`,
      branchName: activeBranch.name,
      branchAddress: activeBranch.address,
      dateLabel: `${chosenDateObj.dayLabel}, ${chosenDateObj.dateLabel}`,
      slot: selectedSlot,
      stylistName: chosenStylist.name,
      guestName: cleanedName,
      guestPhone: digitsOnlyPhone.slice(-10),
      services: selectedServices.map((s) => ({
        id: s.id,
        name: s.name,
        durationMins: s.durationMins,
        priceInr: s.priceInr,
      })),
      totalMins: totals.mins,
      totalInr: totals.inr,
    });
    setStep(4);
  };

  const handleStartNewBooking = () => {
    setConfirmedReceipt(null);
    setGuestName('');
    setGuestPhone('');
    setGuestEmail('');
    setGuestNotes('');
    setFormError('');
    setCopiedCode(false);
    onResetServices();
    setStep(1);
  };

  const handleCopySummary = async () => {
    if (!confirmedReceipt) return;
    const summary = [
      `Aurelia Hair & Beauty — Confirmed Booking ${confirmedReceipt.bookingCode}`,
      `Studio: ${confirmedReceipt.branchName}`,
      `When: ${confirmedReceipt.dateLabel} at ${confirmedReceipt.slot}`,
      `Stylist: ${confirmedReceipt.stylistName}`,
      `Services: ${confirmedReceipt.services.map((s) => s.name).join(', ')}`,
      `Estimated Total: ${formatInr(confirmedReceipt.totalInr)} (${confirmedReceipt.totalMins} min)`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summary);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      setCopiedCode(false);
    }
  };

  const STEP_LABELS = ['Studio & Services', 'Date & Slot', 'Guest Details', 'Confirmed'];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Online appointment booking"
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1714]/55 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-xl flex-col border-l border-[#E5DCCD] bg-[#FAF7F2] text-[#1C1714]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#E5DCCD] bg-[#FFFDF9] px-6 py-4">
          <div>
            <p className="text-xs font-medium text-[#9E7630]">Online Appointment</p>
            <h2 className="font-display text-2xl font-semibold text-[#1C1714]">
              {step === 4 ? 'Booking Confirmed' : 'Reserve your studio chair'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E5DCCD] bg-[#FAF7F2] text-[#1C1714] hover:border-[#9E7630] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="grid grid-cols-4 border-b border-[#E5DCCD] bg-[#FFFDF9] px-6 py-3 text-[11px]">
          {STEP_LABELS.map((label, idx) => {
            const stepNum = (idx + 1) as BookingStep;
            const isCurrent = step === stepNum;
            const isPast = step > stepNum;
            return (
              <div
                key={label}
                className={`flex items-center gap-1.5 font-medium ${
                  isCurrent
                    ? 'text-[#1C1714]'
                    : isPast
                      ? 'text-[#9E7630]'
                      : 'text-[#665D52]/65'
                }`}
              >
                <span className="tabular-nums">{stepNum}.</span>
                <span className="truncate">{label}</span>
              </div>
            );
          })}
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label
                  htmlFor="booking-branch-select"
                  className="block text-xs font-semibold text-[#1C1714]"
                >
                  Select Salon Studio
                </label>
                <div className="relative mt-2">
                  <MapPin
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#9E7630]"
                    aria-hidden="true"
                  />
                  <select
                    id="booking-branch-select"
                    value={selectedBranchId}
                    onChange={(e) => onSelectBranch(e.target.value)}
                    className="h-11 w-full rounded-md border border-[#E5DCCD] bg-[#FFFDF9] pr-4 pl-10 text-sm font-medium text-[#1C1714] focus:border-[#9E7630] focus:outline-none"
                  >
                    {SALON_BRANCHES.map((b) => (
                      <option key={b.id} value={b.id}>
                        {b.name} ({b.city})
                      </option>
                    ))}
                  </select>
                </div>
                <p className="mt-1.5 text-xs text-[#665D52]">{activeBranch.address}</p>
              </div>

              <div className="border-t border-[#E5DCCD] pt-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-semibold text-[#1C1714]">
                    Selected Treatments ({selectedServices.length})
                  </h3>
                  {selectedServices.length > 0 && (
                    <button
                      type="button"
                      onClick={onResetServices}
                      className="text-xs font-medium text-[#665D52] underline-offset-4 hover:text-[#1C1714] hover:underline cursor-pointer"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                {selectedServices.length === 0 ? (
                  <div className="mt-3 rounded-lg border border-dashed border-[#C69C53] bg-[#FFFDF9] p-5 text-center">
                    <p className="text-sm font-medium text-[#1C1714]">
                      Your appointment bag is empty
                    </p>
                    <p className="mt-1 text-xs text-[#665D52]">
                      Add at least one signature treatment below to choose your time slot.
                    </p>
                  </div>
                ) : (
                  <ul className="mt-3 divide-y divide-[#E5DCCD] rounded-lg border border-[#E5DCCD] bg-[#FFFDF9]">
                    {selectedServices.map((srv) => (
                      <li
                        key={srv.id}
                        className="flex items-center justify-between gap-4 px-4 py-3.5"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#1C1714]">{srv.name}</p>
                          <p className="mt-0.5 text-xs text-[#665D52] tabular-nums">
                            {srv.category} · {srv.durationMins} min
                          </p>
                        </div>
                        <div className="flex items-center gap-3 shrink-0">
                          <span className="text-sm font-semibold text-[#1C1714] tabular-nums">
                            {formatInr(srv.priceInr)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onToggleService(srv.id)}
                            aria-label={`Remove ${srv.name}`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded text-[#665D52] hover:bg-[#F1EAE0] hover:text-[#1C1714] cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {quickPickServices.length > 0 && (
                <div className="border-t border-[#E5DCCD] pt-5">
                  <p className="text-xs font-semibold text-[#665D52]">
                    {selectedServices.length === 0
                      ? 'Popular Studio Treatments'
                      : 'Add Another Treatment'}
                  </p>
                  <div className="mt-3 space-y-2.5">
                    {quickPickServices.map((srv) => (
                      <div
                        key={srv.id}
                        className="flex items-center justify-between gap-3 rounded-lg border border-[#E5DCCD] bg-[#FFFDF9] px-4 py-3"
                      >
                        <div>
                          <p className="text-sm font-medium text-[#1C1714]">{srv.name}</p>
                          <p className="text-xs text-[#665D52] tabular-nums">
                            {srv.durationMins} min · {formatInr(srv.priceInr)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onToggleService(srv.id)}
                          className="inline-flex min-h-[36px] items-center gap-1 rounded-md border border-[#E5DCCD] bg-[#FAF7F2] px-3 py-1.5 text-xs font-semibold text-[#1C1714] hover:border-[#9E7630] hover:text-[#9E7630] whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Add</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#1C1714]">Choose Date</p>
                <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                  {upcomingDates.map((d) => {
                    const active = d.iso === selectedDateIso;
                    return (
                      <button
                        key={d.iso}
                        type="button"
                        onClick={() => setSelectedDateIso(d.iso)}
                        className={`rounded-md border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                          active
                            ? 'border-[#1C1714] bg-[#1C1714] text-[#FAF7F2]'
                            : 'border-[#E5DCCD] bg-[#FFFDF9] text-[#1C1714] hover:border-[#9E7630]'
                        }`}
                      >
                        <span className="block text-xs font-semibold">{d.dayLabel}</span>
                        <span
                          className={`mt-0.5 block text-xs tabular-nums ${
                            active ? 'text-[#FAF7F2]/80' : 'text-[#665D52]'
                          }`}
                        >
                          {d.dateLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-[#E5DCCD] pt-5">
                <label
                  htmlFor="stylist-select"
                  className="block text-xs font-semibold text-[#1C1714]"
                >
                  Preferred Stylist
                </label>
                <select
                  id="stylist-select"
                  value={selectedStylistId}
                  onChange={(e) => setSelectedStylistId(e.target.value)}
                  className="mt-2 h-11 w-full rounded-md border border-[#E5DCCD] bg-[#FFFDF9] px-3.5 text-sm text-[#1C1714] focus:border-[#9E7630] focus:outline-none"
                >
                  {STYLIST_OPTIONS.map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.name} — {st.specialty}
                    </option>
                  ))}
                </select>
              </div>

              <div className="border-t border-[#E5DCCD] pt-5">
                <p className="text-xs font-semibold text-[#1C1714]">Available Time Slots</p>
                <div className="mt-3 space-y-4">
                  {TIME_SLOT_GROUPS.map((group) => (
                    <div key={group.period}>
                      <p className="text-xs font-medium text-[#665D52]">{group.period}</p>
                      <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
                        {group.slots.map((slot) => {
                          const isSelected = slot === selectedSlot;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setSelectedSlot(slot)}
                              className={`min-h-[40px] rounded-md border px-2 py-2 text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                                isSelected
                                  ? 'border-[#9E7630] bg-[#9E7630] text-[#FAF7F2]'
                                  : 'border-[#E5DCCD] bg-[#FFFDF9] text-[#1C1714] hover:border-[#9E7630]'
                              }`}
                            >
                              {slot}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <form id="booking-guest-form" onSubmit={handleConfirmSubmit} className="space-y-5">
              <div className="rounded-lg border border-[#E5DCCD] bg-[#FFFDF9] p-4 text-xs text-[#665D52]">
                <p className="font-semibold text-[#1C1714]">{activeBranch.name}</p>
                <p className="mt-1 tabular-nums">
                  {upcomingDates.find((d) => d.iso === selectedDateIso)?.dayLabel},{' '}
                  {upcomingDates.find((d) => d.iso === selectedDateIso)?.dateLabel} · {selectedSlot} ·{' '}
                  {totals.mins} min
                </p>
              </div>

              {formError && (
                <div
                  role="alert"
                  className="rounded-md border border-[#9E2A2B]/30 bg-[#9E2A2B]/8 px-4 py-3 text-xs font-medium text-[#7A1C1D]"
                >
                  {formError}
                </div>
              )}

              <div>
                <label htmlFor="guest-name" className="block text-xs font-semibold text-[#1C1714]">
                  Full Name *
                </label>
                <input
                  id="guest-name"
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g., Priya Sharma"
                  className="mt-1.5 h-11 w-full rounded-md border border-[#E5DCCD] bg-[#FFFDF9] px-3.5 text-sm text-[#1C1714] placeholder:text-[#665D52]/65 focus:border-[#9E7630] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="guest-phone" className="block text-xs font-semibold text-[#1C1714]">
                  Mobile Number (WhatsApp / SMS confirmation) *
                </label>
                <input
                  id="guest-phone"
                  type="tel"
                  required
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="10-digit mobile number"
                  className="mt-1.5 h-11 w-full rounded-md border border-[#E5DCCD] bg-[#FFFDF9] px-3.5 text-sm text-[#1C1714] tabular-nums placeholder:text-[#665D52]/65 focus:border-[#9E7630] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="guest-email" className="block text-xs font-semibold text-[#1C1714]">
                  Email Address (optional)
                </label>
                <input
                  id="guest-email"
                  type="email"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="priya@example.com"
                  className="mt-1.5 h-11 w-full rounded-md border border-[#E5DCCD] bg-[#FFFDF9] px-3.5 text-sm text-[#1C1714] placeholder:text-[#665D52]/65 focus:border-[#9E7630] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="guest-notes" className="block text-xs font-semibold text-[#1C1714]">
                  Hair History or Styling Notes (optional)
                </label>
                <textarea
                  id="guest-notes"
                  rows={3}
                  value={guestNotes}
                  onChange={(e) => setGuestNotes(e.target.value)}
                  placeholder="Mention past keratin, henna, or bridal trial preferences..."
                  className="mt-1.5 w-full rounded-md border border-[#E5DCCD] bg-[#FFFDF9] p-3.5 text-sm text-[#1C1714] placeholder:text-[#665D52]/65 focus:border-[#9E7630] focus:outline-none"
                />
              </div>
            </form>
          )}

          {step === 4 && confirmedReceipt && (
            <div className="space-y-6">
              <div className="rounded-xl border border-[#9E7630]/50 bg-[#FFFDF9] p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#9E7630]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-[#9E7630]">
                      Instant Demo Confirmation
                    </p>
                    <h3 className="mt-1 font-display text-3xl font-semibold text-[#1C1714]">
                      We&apos;re ready for you, {confirmedReceipt.guestName}
                    </h3>
                    <p className="mt-1 text-xs text-[#665D52]">
                      Reference ID:{' '}
                      <span className="font-semibold text-[#1C1714] tabular-nums">
                        {confirmedReceipt.bookingCode}
                      </span>
                    </p>
                  </div>
                </div>

                <dl className="mt-6 space-y-3 border-t border-[#E5DCCD] pt-5 text-sm">
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-[#665D52]">Studio</dt>
                    <dd className="text-right font-medium text-[#1C1714]">
                      {confirmedReceipt.branchName}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-[#665D52]">Date &amp; Time</dt>
                    <dd className="text-right font-medium text-[#1C1714] tabular-nums">
                      {confirmedReceipt.dateLabel} · {confirmedReceipt.slot}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-[#665D52]">Stylist</dt>
                    <dd className="text-right font-medium text-[#1C1714]">
                      {confirmedReceipt.stylistName}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="text-[#665D52]">Contact</dt>
                    <dd className="text-right font-medium text-[#1C1714] tabular-nums">
                      +91 {confirmedReceipt.guestPhone}
                    </dd>
                  </div>
                </dl>

                <div className="mt-5 border-t border-[#E5DCCD] pt-4">
                  <p className="text-xs font-semibold text-[#665D52]">Booked Treatments</p>
                  <ul className="mt-2.5 space-y-2 text-sm">
                    {confirmedReceipt.services.map((srv) => (
                      <li key={srv.id} className="flex items-center justify-between gap-4">
                        <span className="text-[#1C1714]">{srv.name}</span>
                        <span className="font-medium text-[#1C1714] tabular-nums">
                          {formatInr(srv.priceInr)}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex items-center justify-between border-t border-[#E5DCCD] pt-3 text-sm font-semibold text-[#1C1714]">
                    <span className="tabular-nums">
                      Estimated Total ({confirmedReceipt.totalMins} min)
                    </span>
                    <span className="tabular-nums">{formatInr(confirmedReceipt.totalInr)}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-md border border-[#E5DCCD] bg-[#FFFDF9] px-4 py-2 text-xs font-semibold text-[#1C1714] hover:border-[#9E7630] cursor-pointer"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-4 w-4 text-[#9E7630]" aria-hidden="true" />
                      <span>Summary Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Booking Pass</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleStartNewBooking}
                  className="inline-flex min-h-[42px] flex-1 items-center justify-center rounded-md bg-[#1C1714] px-4 py-2 text-xs font-semibold text-[#FAF7F2] hover:bg-[#9E7630] cursor-pointer"
                >
                  Book Another Visit
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {step !== 4 && (
          <div className="border-t border-[#E5DCCD] bg-[#FFFDF9] px-6 py-4">
            <div className="mb-3 flex items-center justify-between text-xs text-[#665D52]">
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Calendar className="h-3.5 w-3.5 text-[#9E7630]" aria-hidden="true" />
                {selectedServices.length}{' '}
                {selectedServices.length === 1 ? 'service' : 'services'} · {totals.mins} min
              </span>
              <span className="text-sm font-semibold text-[#1C1714] tabular-nums">
                {formatInr(totals.inr)}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => {
                    setFormError('');
                    setStep((prev) => (prev - 1) as BookingStep);
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#E5DCCD] bg-[#FAF7F2] px-4 py-2.5 text-xs font-semibold text-[#1C1714] hover:border-[#9E7630] cursor-pointer"
                >
                  Back
                </button>
              )}

              {step === 1 && (
                <button
                  type="button"
                  disabled={selectedServices.length === 0}
                  onClick={() => setStep(2)}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-md bg-[#1C1714] px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#9E7630] disabled:cursor-not-allowed disabled:bg-[#1C1714]/35 cursor-pointer"
                >
                  Continue to Date &amp; Time
                </button>
              )}

              {step === 2 && (
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-md bg-[#1C1714] px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#9E7630] cursor-pointer"
                >
                  Continue to Guest Details
                </button>
              )}

              {step === 3 && (
                <button
                  type="submit"
                  form="booking-guest-form"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-md bg-[#9E7630] px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] transition-colors hover:bg-[#856124] cursor-pointer"
                >
                  Confirm Appointment
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
