"use client";
import Image from "next/image";
import React from "react";
import phoneImage from "../../assets/images/whyBest.png"; // replace with your actual image

const WhyBestSection = () => {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
        {/* Left - Image */}
        <div className="w-full md:w-1/2 relative">
          <Image
            src={phoneImage}
            alt="Phone in hand"
            className="rounded-lg"
            layout="responsive"
            width={600}
            height={400}
            objectFit="cover"
          />
        </div>

        {/* Right - Text Content */}
        <div className="w-full md:w-1/2 ml-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            WHY IT IS THE BEST
          </h2>
          <div className="w-16 h-1 bg-[#374b8c] mb-6"></div>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua enim ad
            minim veniam
          </p>
          <ul className="space-y-3 text-gray-700 text-sm">
            <li className="flex items-start">
              <span className="text-blue-800 mr-2 mt-1">›</span>
              Labore et dolore magna aliqua enim.
            </li>
            <li className="flex items-start">
              <span className="text-blue-800 mr-2 mt-1">›</span>
              Veniam quis nostrud exercitation.
            </li>
            <li className="flex items-start">
              <span className="text-blue-800 mr-2 mt-1">›</span>
              Ullamco laboris nisi ut aliquip commodo.
            </li>
            <li className="flex items-start">
              <span className="text-blue-800 mr-2 mt-1">›</span>
              Duis aute irure dolor in reprehenderit in voluptate.
            </li>
            <li className="flex items-start">
              <span className="text-blue-800 mr-2 mt-1">›</span>
              Velit esse cillum dolore eu fugiat nulla pariatur.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default WhyBestSection;
