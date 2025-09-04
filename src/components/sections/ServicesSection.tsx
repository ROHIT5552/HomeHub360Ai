// import React from 'react';

// const ServicesSection: React.FC = () => {
//   const services = [
//     {
//       title: 'Inventory Management',
//       description: 'Easily upload and track everything you own — from appliances to furniture — with photos, details, and categories.',
//       features: ['Categorize with Ease', 'Add & Manage Inventory Items', 'Upload Documents That Matter', 'Map Items to Properties & Rooms']
//     },
//     {
//       title: 'Document Management',
//       description: 'Keep home-related files like warranties, deeds, insurance, and receipts safe and accessible anytime.',
//       features: ['Organize by Category', 'Upload Any Type of Document', 'Link to Properties & Inventory', 'Edit & Update Anytime']
//     },
//     {
//       title: 'Custom Notifications & Reminders',
//       description: 'Never miss a maintenance date, bill payment, or seasonal task with smart reminders delivered how and when you want.',
//       features: ['View Builder-Scheduled Reminders', 'Swift & KotlinCreate Your Own Reminders', 'Mark Tasks as Done', 'Smart Notifications, Right on Your Phone']
//     },
//     {
//       title: 'Property Management',
//       description: 'Easily manage property details, maintenance schedules, and key documents all in one centralized dashboard.',
//       features: ['Market Analysis', 'Technology Consulting', 'Growth Planning', 'Performance Optimization']
//     }
//   ];

//   return (
//     <section className="min-h-screen bg-gradient-to-br from-blue-100 to-pink-50 py-20">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl md:text-6xl font-bold mb-6">
//             <span className="bg-gradient-to-r from-blue-600 to-blue-900 bg-clip-text text-transparent">
//               Our Services
//             </span>
//           </h2>
//           <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//             From managing your belongings and important documents to keeping track of maintenance and property tasks, our intelligent platform simplifies every aspect of your home life. With smart tools and timely reminders, HomeHub360 brings control, clarity, and convenience right to your fingertips.
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
//           {services.map((service, index) => (
//             <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
//               <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
//               <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
              
//               <div className="space-y-2">
//                 <h4 className="font-semibold text-gray-800 mb-3">Key Features:</h4>
//                 {service.features.map((feature, featureIndex) => (
//                   <div key={featureIndex} className="flex items-center">
//                     <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-blue-800 rounded-full mr-3"></div>
//                     <span className="text-gray-600">{feature}</span>
//                   </div>
//                 ))}
//               </div>

//               <button className="mt-6 bg-gradient-to-r from-blue-600 to-blue-900 text-white px-6 py-3 rounded-full font-medium hover:shadow-lg transition-all duration-300 transform hover:scale-105">
//                 Learn More
//               </button>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ServicesSection;

import React from 'react';
import { Cloud, Phone, Edit } from 'lucide-react';

export default function ServicesSection() {
  return (
    <div className="bg-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            <span className="bg-[#374b8c] bg-clip-text text-transparent">
             We Offer Your Needs
            </span>
          </h2>
          <div className="w-16 h-0.5 bg-[#374b8c] mx-auto mb-8"></div>
          <div className="max-w-3xl mx-auto">
            <p className="text-gray-600 text-md leading-relaxed mb-2">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            </p>
            <p className="text-gray-600 text-md leading-relaxed">
              Excepteur sint occaecat cupidatat non proident, sunt in culpa.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Your Data In Cloud */}
          <div className="text-center">
            <div className="w-16 h-16 border-2 border-blue-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <Cloud className="w-8 h-8 text-blue-800" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Your Data In Cloud
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipisic elit, sed do eiusmod tempor.
            </p>
          </div>

          {/* 24/7 Support */}
          <div className="text-center">
            <div className="w-16 h-16 border-2 border-blue-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <Phone className="w-8 h-8 text-blue-800" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              24/7 Support
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi.
            </p>
          </div>

          {/* Exclusive Design */}
          <div className="text-center">
            <div className="w-16 h-16 border-2 border-blue-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <Edit className="w-8 h-8 text-blue-800" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              Exclusive Design
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipisic elit, sed do eiusmod tempor.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}