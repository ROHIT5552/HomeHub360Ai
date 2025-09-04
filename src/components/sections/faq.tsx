"use client";
import { useState } from "react";
import Image from "next/image";
import faqImage from "../../assets/images/AppointmentSettingService.jpg"; // Replace with your actual image

const faqs = [
  {
    question: "1. Officia deserunt mollit anim est laborum?",
    answer:
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem.",
  },
  {
    question: "2. Sed ut perspiciatis unde omnis?",
    answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
  },
  {
    question: "3. Excepteur sint occaecat cupidatat?",
    answer: "Duis aute irure dolor in reprehenderit in voluptate velit esse.",
  },
  {
    question: "4. Duis aute irure dolor in reprehenderit?",
    answer: "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit.",
  },
];

const FaqSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setActiveIndex(index === activeIndex ? null : index);
  };

  return (
    <section className="bg-[#f9f9f9] py-16 px-4 sm:px-6 lg:px-16">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Section - FAQs */}
        <div>
          <h2 className="text-3xl font-bold text-black mb-4 uppercase">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 mb-2">
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          </p>
          <p className="text-gray-600 mb-8">
            Excepteur sint occaecat cupidatat non proident, sunt in culpa.
          </p>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border-b border-gray-300 pb-4 cursor-pointer"
              >
                <div
                  className="flex justify-between items-center"
                  onClick={() => toggle(index)}
                >
                  <h4 className="font-medium text-gray-800">{faq.question}</h4>
                  <span className="text-xl">
                    {activeIndex === index ? "▲" : "▼"}
                  </span>
                </div>
                {activeIndex === index && (
                  <p className="text-gray-600 mt-2 transition-all duration-300 ease-in-out">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Right Section - Image */}
        <div className="w-full flex justify-center">
          <Image
            src={faqImage}
            alt="FAQ illustration"
            className="w-full max-w-md rounded-md shadow-lg"
            priority
          />
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
