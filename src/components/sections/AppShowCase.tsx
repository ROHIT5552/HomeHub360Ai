"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

// Import images
import homeSectionImage from "../../assets/images/hf.jpg";
import inventorySectionImage from "../../assets/images/AI.jpg";
import properties from "../../assets/images/properties.jpg";
import reminders from "../../assets/images/re.jpg";
import hf2 from "../../assets/images/hf2.jpg";
import OpenerEssentials from "../../assets/images/Opener-Essentials.png";
import addDocument from "../../assets/images/Screenshot-Add_Document.png";
import appManagement from "../../assets/images/Screenshot-App_Mngmt.png";
import documents from "../../assets/images/Screenshot-Documents.png";
import maintenance from "../../assets/images/Screenshot-Maintenance.png";
import newItem from "../../assets/images/Screenshot-New-Item.png"
import support1 from "../../assets/images/Supporting_image_01.png"
import support2 from "../../assets/images/Supporting_Image_02.png"

// Screenshots array
const screenshots = [
  { image: homeSectionImage, title: "Home Screen" },
  { image: inventorySectionImage, title: "Inventory Management" },
  { image: properties, title: "Properties" },
  { image: reminders, title: "Reminders" },
  { image: hf2, title: "Dashboard" },
  { image: addDocument, title: "Add Document" },
  { image: appManagement, title: "App Management" },
  { image: documents, title: "Documents" },
  { image: maintenance, title: "Maintenance" },
  { image: newItem, title: "New Item" },
  { image: support1, title: "Support Image 01" },
  { image: support2, title: "Support Image 02" },
];


const AppShowcase = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === screenshots.length - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Wrap-around index
  const getImageAtIndex = (index: number) => {
    const wrapped = ((index % screenshots.length) + screenshots.length) % screenshots.length;
    return screenshots[wrapped];
  };

  return (
    <section id="showcase" className=" bg-gray-100 relative overflow-hidden py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
            <span className="bg-[#374b8c] bg-clip-text text-transparent">APP SCREENSHOTS</span>
          </h2>
        </div>

        {/* Screenshots */}
        <div className="flex justify-center items-center">
          <div className="relative flex items-center justify-center">
            {/* Left Side Images (desktop only) */}
            <div className="hidden md:flex absolute left-[-160px] top-1/2 transform -translate-y-1/2 flex-col gap-6 z-10">
              {[2, 1].map((offset, i) => (
                <div
                  key={`left-${i}`}
                  className="w-28 h-56 rounded-2xl shadow-lg overflow-hidden transform rotate-[-10deg] relative"
                >
                  <Image
                    src={getImageAtIndex(currentIndex - offset).image}
                    alt={`Prev ${offset}`}
                    fill
                    className="object-cover"
                    quality={85}
                    priority={false}
                  />
                </div>
              ))}
            </div>

            {/* iPhone Frame */}
             <div className="relative w-[240px] h-[500px] bg-black rounded-[36px] p-3 shadow-2xl">
              <div className="relative w-full h-full bg-white rounded-[30px] overflow-hidden">
               {/* <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-32 h-4 bg-black rounded-b-2xl z-30"></div> */}
                {/* Status Bar */}
                {/* <div className="absolute top-0 left-0 right-0 h-8 bg-black z-20 flex items-center justify-center">
                  <div className="w-16 h-1 bg-gray-800 rounded-full"></div>
                </div> */}
                {/* Home Indicator */}
                <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-300 rounded-full z-20"></div>

                {/* Auto Scrolling Screenshots */}
                <div className="relative w-full h-full overflow-hidden">
                  {screenshots.map((screenshot, index) => (
                    <div
                      key={index}
                      className={`absolute inset-0 transition-transform duration-1000 ease-in-out ${
                        index === currentIndex
                          ? "translate-x-0"
                          : index < currentIndex
                          ? "-translate-x-full"
                          : "translate-x-full"
                      }`}
                    >
                      <Image
                        src={screenshot.image}
                        alt={screenshot.title}
                        fill
                        className="object-cover"
                        quality={90}
                        priority={index === currentIndex}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side Images (desktop only) */}
            <div className="hidden md:flex absolute right-[-160px] top-1/2 transform -translate-y-1/2 flex-col gap-6 z-10">
              {[1, 2].map((offset, i) => (
                <div
                  key={`right-${i}`}
                  className="w-28 h-56 rounded-2xl shadow-lg overflow-hidden transform rotate-[10deg] relative"
                >
                  <Image
                    src={getImageAtIndex(currentIndex + offset).image}
                    alt={`Next ${offset}`}
                    fill
                    className="object-cover"
                    quality={85}
                    priority={false}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="text-center mt-8 mb-4">
          <h3 className="text-xl font-semibold text-foreground">
            {screenshots[currentIndex].title}
          </h3>
        </div>
      </div>
    </section>
  );
};

export default AppShowcase;
