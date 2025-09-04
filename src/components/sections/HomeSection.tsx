"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Play, Download } from "lucide-react";
import Image from "next/image";
import OpenerEssentials from "../../assets/images/Opener-Essentials.png";
import addDocument from "../../assets/images/Screenshot-Add_Document.png";
import appManagement from "../../assets/images/Screenshot-App_Mngmt.png";
import documents from "../../assets/images/Screenshot-Documents.png";
import maintenance from "../../assets/images/Screenshot-Maintenance.png";
import newItem from "../../assets/images/Screenshot-New-Item.png";
import support1 from "../../assets/images/Supporting_image_01.png";
import support2 from "../../assets/images/Supporting_Image_02.png";
import homeSectionImage from "../../assets/images/Screenshot-Welcome(hero).png";
import inventorySectionImage from "../../assets/images/Screenshot-Inventory.png";
import properties from "../../assets/images/properties.jpg";
import reminders from "../../assets/images/re.jpg";
import hf2 from "../../assets/images/hf2.jpg";

const Hero = () => {
  const carouselImages = [
    homeSectionImage,
    inventorySectionImage,
    properties,
    reminders,
    hf2,
    OpenerEssentials,
    support1,
    support2,
    newItem,
    maintenance,
    documents,
    appManagement,
    addDocument,
  ];

  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const scrollStep = 300;
    const delay = 3000;

    let timeoutId: NodeJS.Timeout;

    const scroll = () => {
      if (!container) return;

      const maxScrollLeft = container.scrollWidth - container.clientWidth;

      if (Math.ceil(container.scrollLeft) >= maxScrollLeft) {
        timeoutId = setTimeout(() => {
          container.scrollTo({ left: 0, behavior: "smooth" });
        }, 1000);
      } else {
        container.scrollBy({ left: scrollStep, behavior: "smooth" });
      }

      timeoutId = setTimeout(scroll, delay);
    };

    timeoutId = setTimeout(scroll, delay);

    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 pt-24 pb-32">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left Section - 40% on large screens */}
          <div className="w-full lg:w-2/5 animate-in fade-in slide-in-from-left-10 duration-1000">
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 md:mt-2 leading-tight">
              Welcome to{" "}
              <span className="bg-[#374b8c] bg-clip-text text-transparent">
                Home Hub 360
              </span>
              .
            </h1>
            <h3 className="text-2xl mb-6 leading-relaxed">
              your all-in-one command center for modern homeownership.
            </h3>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Say goodbye to chaos. Home Hub 360 centralizes your documents,
              warranties, manuals, and apps into one intuitive platform, so
              everything you need is right at your fingertips.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="bg-[#374b8c] text-white hover:bg-white hover:text-black"
              >
                <Download className="w-4 h-4 mr-2" />
                Get the App
              </Button>

              <Button variant="outline" size="lg" className="group">
                <Play className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                Watch video
              </Button>
            </div>
          </div>

          {/* Right Section - 60% on large screens */}
          <div className="w-full lg:w-3/5 animate-in fade-in slide-in-from-right-1/2 duration-1000 mt-10 lg:mt-0">
            <div
              ref={scrollContainerRef}
              className="flex overflow-x-auto gap-6 snap-x snap-mandatory px-2 py-4 scroll-smooth scrollbar-hide"
            >
              {carouselImages.map((image, index) => (
                <div
                  key={index}
                  className="relative snap-center flex-shrink-0 w-64 h-96 transition-transform hover:scale-105 duration-300 rounded-3xl overflow-hidden shadow-xl"
                >
                  <Image
                    src={image}
                    alt={`App screenshot ${index + 1}`}
                    className="object-contain w-full h-full"
                  />
                  <div className="absolute -z-10 inset-0 rounded-3xl bg-gradient-to-r from-blue-300 to-purple-400 blur-2xl opacity-20 animate-pulse" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
