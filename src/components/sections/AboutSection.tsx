
import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex items-center justify-center py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            <span className="bg-[#374b8c] bg-clip-text text-transparent">
              About Home Hub 360
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Home Hub 360 gives you one smart space to track everything in your home, from appliances and repairs to services and reminders. Snap photos of receipts, get notified when it's time for m
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              To empower businesses and individuals with innovative digital solutions that drive growth, 
              enhance user experiences, and create lasting impact in the digital landscape.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              With years of expertise in design and development, we've helped hundreds of clients 
              transform their vision into reality through thoughtful, user-centered design.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6 mt-8">
              <div className="text-center p-6 bg-white rounded-xl shadow-md">
                <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
                <div className="text-gray-600">Projects Completed</div>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-md">
                <div className="text-3xl font-bold text-purple-600 mb-2">50+</div>
                <div className="text-gray-600">Happy Clients</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-blue-900 to-blue-600 rounded-2xl p-8 text-white">
              <h4 className="text-2xl font-bold mb-4">Our Values</h4>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                  Innovation & Creativity
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                  Quality & Excellence
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                  Client Satisfaction
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                  Continuous Learning
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;