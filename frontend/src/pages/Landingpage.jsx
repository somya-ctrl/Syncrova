import React from "react";

import Features from "../components/landing/Features";
import Hero from "../components/landing/Hero";
import Footer from "../components/landing/Footer";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#060608] text-white selection:bg-white selection:text-black">
      <main>
        <Hero />

        <Features />
      </main>

      <Footer />
    </div>
  );
};

export default LandingPage;
