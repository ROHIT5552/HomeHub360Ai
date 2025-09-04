"use client";
import { useEffect, useState } from "react";
 
const testimonials = [
  {
    id: 1,
    text: "\u201cExcepteur sint occaecat cupidatat non proident...Excepteur sint occaecat cupidatat non proident Excepteur sint occaecat cupidatat non proident\u201d",
    name: "Kevin Limen",
    role: "CEO @ Sisnova Group",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    id: 2,
    text: "\u201cSed ut perspiciatis unde omnis iste natus error...\u201d",
    name: "Kevin Limen",
    role: "CEO @ Sisnova Group",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
  },
  {
    id: 3,
    text: "\u201cNemo enim ipsam voluptatem quia voluptas...\u201d",
    name: "Kevin Limen",
    role: "CEO @ Sisnova Group",
    image: "https://randomuser.me/api/portraits/men/50.jpg",
  },
  {
    id: 4,
    text: "\u201cAt vero eos et accusamus et iusto odio dignissimos...\u201d",
    name: "Kevin Limen",
    role: "CEO @ Sisnova Group",
    image: "https://randomuser.me/api/portraits/men/60.jpg",
  },
];
 
export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
 
  const getTestimonial = (indexOffset: number) => {
    const index = (activeIndex + indexOffset + testimonials.length) % testimonials.length;
    return testimonials[index];
  };
 
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);
 
  return (
    <section className="py-24 bg-black-100 text-center">
      <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6">
            <span className="bg-[#374b8c] bg-clip-text text-transparent">
              TESTIMONIALS
            </span>
          </h2>
          <div className="w-20 h-1 mx-auto my-2 bg-blue-500 mb-10" />
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-4">
            Hear what our clients say about us. 
          </p>
        </div>
        <div className="relative w-full flex justify-center">
        <div className="relative w-[960px] h-[280px]">
          {[getTestimonial(-1), getTestimonial(0), getTestimonial(1)].map((t, i) => {
            const offset = i - 1;
            const isActive = offset === 0;
            return (
              <div
                key={t.id}
                className={`absolute transition-all duration-500 ease-in-out w-[300px] p-6 rounded-xl bg-white shadow-xl text-left transform ${
                  isActive
                    ? "z-20 scale-100 opacity-100 top-0 left-[330px]"
                    : offset === -1
                    ? "z-10 scale-90 opacity-30 top-5 left-0"
                    : "z-10 scale-90 opacity-30 top-5 left-[660px]"
                }`}
              >
                <p className="italic text-gray-700 text-sm leading-relaxed">
                  {t.text}
                </p>
                <div className="flex items-center gap-3 mt-6">
                  <img src={t.image} className="w-10 h-10 rounded-full" />
                  <div>
                    <p className="text-sm font-semibold">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
 
      <div className="flex justify-center gap-2">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIndex(i)}
            className={`w-3 h-3 rounded-full border transition-all duration-300 ${
  i === activeIndex ? "bg-blue-500 border-blue-500" : "border-gray-300"
            }`}
          />
        ))}
      </div>
    </section>
  );
}