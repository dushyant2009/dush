import { useState } from 'react';
import { BookingDrawer } from './components/BookingDrawer';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LookbookGallery } from './components/LookbookGallery';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';
import { SalonLocator } from './components/SalonLocator';
import { ServicesMenu } from './components/ServicesMenu';
import { SALON_BRANCHES } from './data/salonData';

export default function App() {
  const [selectedBranchId, setSelectedBranchId] = useState<string>(SALON_BRANCHES[0].id);
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>(['srv-runway-cut']);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const handleToggleService = (serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId],
    );
  };

  const handleBookLook = (serviceId: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(serviceId) ? prev : [...prev, serviceId],
    );
    setIsBookingOpen(true);
  };

  const handleBookAtBranch = (branchId: string) => {
    setSelectedBranchId(branchId);
    setIsBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C1714]">
      <Navbar
        selectedServiceCount={selectedServiceIds.length}
        onOpenBooking={() => setIsBookingOpen(true)}
      />

      <main>
        <HeroSection onOpenBooking={() => setIsBookingOpen(true)} />
        <ServicesMenu
          selectedServiceIds={selectedServiceIds}
          onToggleService={handleToggleService}
          onOpenBooking={() => setIsBookingOpen(true)}
        />
        <LookbookGallery onBookLook={handleBookLook} />
        <ReviewsSection />
        <SalonLocator
          selectedBranchId={selectedBranchId}
          onBookAtBranch={handleBookAtBranch}
        />
      </main>

      <Footer onOpenBooking={() => setIsBookingOpen(true)} />

      <BookingDrawer
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedBranchId={selectedBranchId}
        onSelectBranch={setSelectedBranchId}
        selectedServiceIds={selectedServiceIds}
        onToggleService={handleToggleService}
        onResetServices={() => setSelectedServiceIds([])}
      />
    </div>
  );
}
