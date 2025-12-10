import React from "react";
import HeroSection from "../components/HeroSection";
import TrustBadges from "../components/TrustBadges";
import StatsSection from "../components/StatsSection";
import CityGrid from "../components/CityGrid";
import PropertyList from "../components/PropertyList";
import Testimonials from "../components/Testimonials";

import BookingSteps from "../components/BookingSteps";
import Offers from "../components/Offers";
import Footer from "../components/Footer";

function Home() {
  return (
    <div className="bg-white text-gray-800 font-sans">
      <HeroSection />
      <TrustBadges />
      <StatsSection />
      <CityGrid />
      <PropertyList />
      <Testimonials/>
      <BookingSteps />
      <Offers />
      <Footer />
    </div>
  );
}

export default Home;
