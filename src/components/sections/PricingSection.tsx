"use client"
import React, { useState, useEffect } from 'react';
import clsx from "clsx";

const PricingSection: React.FC = () => {
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) return null; // Prevent SSR rendering until mounted

  const plans = [
    {
      name: 'Starter',
      price: '$29',
      period: '/month',
      description: 'Perfect for small businesses and startups',
      features: ['Up to 5 projects', 'Basic support', '10GB storage'],
      popular: false,
    },
    {
      name: 'Professional',
      price: '$79',
      period: '/month',
      description: 'Ideal for growing businesses and teams',
      features: ['Unlimited projects', 'Priority support', '100GB storage'],
      popular: true,
    },
    {
      name: 'Enterprise',
      price: '$199',
      period: '/month',
      description: 'For large organizations with custom needs',
      features: ['Everything in Professional', 'Dedicated support', 'Unlimited storage'],
      popular: false,
    },
  ];

  return (
    <section className="bg-gradient-to-br from-slate-50 to-blue-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">
            <span className="bg-[#374b8c] bg-clip-text text-transparent">
              SIMPLE PRICING
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose the perfect plan for your needs. All plans include our core features with no hidden fees.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => {
            const buttonClass = clsx(
              "w-full py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105",
              plan.popular
                ? "bg-[#374b8c] text-white hover:shadow-lg"
                : "border-2 border-gray-300 text-gray-700 hover:border-blue-600 hover:text-blue-600"
            );

            return (
              <div
                key={index}
                className={clsx(
                  "relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2",
                  plan.popular && "ring-2 ring-blue-600 scale-105"
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-[#374b8c] text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600 ml-1">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <div className="w-2 h-2 bg-[#374b8c] rounded-full mr-3"></div>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={buttonClass}>Get Started</button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
