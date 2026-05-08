import { useState } from "react";
import Header from "../components/glow/Header.jsx";
import HeroSection from "../components/glow/HeroSection.jsx";
import PhilosophySection from "../components/glow/PhilosophySection.jsx";
import TreatmentsSection from "../components/glow/TreatmentsSection.jsx";
import EditorialSection from "../components/glow/EditorialSection.jsx";
import WhyGlowSection from "../components/glow/WhyGlowSection.jsx";
import AboutSection from "../components/glow/AboutSection.jsx";
import InstagramGrid from "../components/glow/InstagramGrid.jsx";
import LocationsSection from "../components/glow/LocationsSection.jsx";
import FaqSection from "../components/glow/FaqSection.jsx";
import PricingSection from "../components/glow/PricingSection.jsx";
import CtaSection from "../components/glow/CtaSection.jsx";
import Footer from "../components/glow/Footer.jsx";
import BookingModal from "../components/glow/BookingModal.jsx";

export default function Home() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [pricingRequest, setPricingRequest] = useState(null);

  const handleViewPricing = (pricing) => {
    setPricingRequest({ ...pricing, requestedAt: Date.now() });
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F7F1E8" }}>
      <Header onBookNow={() => setBookingOpen(true)} />

      <main>
        <HeroSection onBookNow={() => setBookingOpen(true)} />
        <PhilosophySection />
        <TreatmentsSection
          onBookNow={() => setBookingOpen(true)}
          onViewPricing={handleViewPricing}
        />
        <PricingSection
          onBookNow={() => setBookingOpen(true)}
          pricingRequest={pricingRequest}
        />
        <EditorialSection onBookNow={() => setBookingOpen(true)} />
        <WhyGlowSection />
        <AboutSection />
        <InstagramGrid />
        <LocationsSection onBookNow={() => setBookingOpen(true)} />
        <FaqSection />
        <CtaSection onBookNow={() => setBookingOpen(true)} />
      </main>

      <Footer />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
