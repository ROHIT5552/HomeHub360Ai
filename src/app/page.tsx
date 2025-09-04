import Footer from "@/components/Footer";
import Header from "@/components/Header";
import AboutSection from "@/components/sections/AboutSection";
import AppShowcase from "@/components/sections/AppShowCase";
import ContactSection from "@/components/sections/ContactSection";
import DownloadSection from "@/components/sections/DownloadSection";
import FaqSection from "@/components/sections/faq";
import AmazingFeaturesSection from "@/components/sections/FeatureSection";
import HomeSection from "@/components/sections/HomeSection";
import PricingSection from "@/components/sections/PricingSection";
import ServicesSection from "@/components/sections/ServicesSection";
import Testimonials from "@/components/sections/Testimonials";
import WhyBestSection from "@/components/sections/WhyItIsBest";
import React from "react";


const Home = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section id="home">
          <HomeSection />
        </section>
        {/* <section id="about">
          <AboutSection />
        </section> */}
        <section id="features">
          <AmazingFeaturesSection />
        </section>
        <section id="whyBest">
          <WhyBestSection />
        </section>
        <section id="pricing">
          <PricingSection />
        </section>
        <section id="testimonials">
          <Testimonials />
        </section>
        <section id="screenshots">
          <AppShowcase />
        </section>
        <DownloadSection/>
        <FaqSection/>
        <section id="contact">
          <ContactSection />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
