"use client";
import React, { useState, useEffect, useRef } from 'react';
import { Folder, Camera, Video, Smartphone, AlertTriangle, Cpu } from 'lucide-react';
import Image from 'next/image';
import inventory from '../../assets/images/Opener-Essentials.png';

export default function AmazingFeaturesSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} className="bg-gray-100 py-20 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">
            <span className="bg-[#374b8c] bg-clip-text text-transparent">
              AMAZING FEATURES
            </span>
          </h2>
          <div className="max-w-2xl mx-auto">
            <p className="text-gray-600 text-base leading-relaxed">
              Discover a smarter way to manage your home with intelligent organization, asset tracking, and full-stack automation.
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 items-center">
          {/* Left Column */}
          <div 
            className={`space-y-8 transition-all duration-1000 ease-out ${
              isVisible ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0'
            }`}
          >
            {/* Organize Documents */}
            <div className="flex items-start space-x-4">
              <div className="text-left">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Organize Documents
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Instantly store and retrieve insurance, appraisal, and manual files in four customizable folders.
                </p>
              </div>
              <div className="flex-shrink-0">
                <div className="w-12 h-12 border-2 rounded-full flex items-center justify-center" style={{ borderColor: '#063970' }}>
                  <Folder className="w-6 h-6" style={{ color: '#063970' }} />
                </div>
              </div>
            </div>

            {/* Inventory Assets */}
            <div className="flex items-start space-x-4">
              <div className="text-left">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Inventory Assets
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Snap, tag, and catalog every item with photos, warranties, prices, and locations for total visibility.
                </p>
              </div>
              <div className="flex-shrink-0">
                <div className="w-12 h-12 border-2 rounded-full flex items-center justify-center" style={{ borderColor: '#063970' }}>
                  <Camera className="w-6 h-6" style={{ color: '#063970' }} />
                </div>
              </div>
            </div>

            {/* Video + Value Tracking */}
            <div className="flex items-start space-x-4">
              <div className="text-left">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Video + Value Tracking
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Record each room once and get video proof, plus cost totals for unbeatable insurance readiness.
                </p>
              </div>
              <div className="flex-shrink-0">
                <div className="w-12 h-12 border-2 rounded-full flex items-center justify-center" style={{ borderColor: '#063970' }}>
                  <Video className="w-6 h-6" style={{ color: '#063970' }} />
                </div>
              </div>
            </div>
          </div>

            {/* Center Column - Phone Screenshot */}
          <div className="relative z-10 mx-auto">
            <div className="relative w-80 h-[600px] bg-black rounded-[58px] p-2 shadow-2xl">
              {/* iPhone Notch */}
              <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-32 h-4 bg-black rounded-b-2xl z-30"></div>
              
              {/* Screen */}
              <div className="relative w-full h-full bg-white rounded-[50px] overflow-hidden">
                {/* Status Bar */}
                <div className="absolute top-0 left-0 right-0 h-12 bg-transparent z-20 flex items-center justify-between px-6 pt-2">
                </div>
                
                {/* App Content */}
                <div className="absolute inset-0 overflow-hidden">
                  <Image 
                    src={inventory}
                    alt="HomeHub360 App Interface"
                    fill
                    className="object-cover object-center scale-113 "
                    quality={90}
                  />
                </div>
              </div>
              
              {/* Home Indicator */}
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-white rounded-full opacity-60"></div>
            </div>
          </div>


          {/* Right Column */}
          <div 
            className={`space-y-8 transition-all duration-1000 ease-out ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'
            }`}
          >
            {/* Smart-App Hub */}
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 border-2 rounded-full flex items-center justify-center" style={{ borderColor: '#063970' }}>
                  <Smartphone className="w-6 h-6" style={{ color: '#063970' }} />
                </div>
              </div>
              <div className="text-left">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Smart-App Hub
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Launch and manage every smart home app from one dashboard for effortless, whole-house control.
                </p>
              </div>
            </div>

            {/* Predictive Maintenance Alerts */}
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 border-2 rounded-full flex items-center justify-center" style={{ borderColor: '#063970' }}>
                  <AlertTriangle className="w-6 h-6" style={{ color: '#063970' }} />
                </div>
              </div>
              <div className="text-left">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Predictive Maintenance Alerts
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Receive AI-timed reminders tailored to your assets and climate, preventing costly breakdowns.
                </p>
              </div>
            </div>

            {/* Full-Stack Home AI */}
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 border-2 rounded-full flex items-center justify-center" style={{ borderColor: '#063970' }}>
                  <Cpu className="w-6 h-6" style={{ color: '#063970' }} />
                </div>
              </div>
              <div className="text-left">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Full-Stack Home AI
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Upgrade to HomeHub360 AI for a self-running ecosystem that auto-organizes, monitors, and alerts—so you don’t have to.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
