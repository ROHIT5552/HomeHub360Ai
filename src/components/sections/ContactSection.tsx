"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  Mail,
  MapPin,
  Phone,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Example: send to backend or show success toast
    console.log("Submitted:", formData);
  };

  return (
    <section className="relative py-20 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url('/map.jpg')` }}>
      <div className="container mx-auto px-4 flex flex-col md:flex-row gap-8 justify-center">
        {/* Left Box */}
        <motion.div
          initial={{ x: -100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-white p-8 rounded-md shadow-md w-full md:w-1/2 max-w-md"
        >
          <h2 className="text-xl font-semibold mb-4">GET IN TOUCH</h2>
          <p className="text-gray-600 mb-6 text-sm">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.
          </p>
          <div className="space-y-4 text-sm text-gray-700">
            <div className="flex items-start gap-2">
              <MapPin className="w-5 h-5 text-blue-800" />
              <span>25 Hill Street, London RTL NW.</span>
            </div>
            <div className="flex items-start gap-2">
              <Phone className="w-5 h-5 text-blue-800" />
              <span>(+088) 89745617</span>
            </div>
            <div className="flex items-start gap-2">
              <Mail className="w-5 h-5 text-blue-800" />
              <span>contact@gmail.com</span>
            </div>
          </div>
          <div className="flex space-x-4 mt-6">
            <Facebook className="w-5 h-5 text-gray-500 hover:text-blue-600 cursor-pointer" />
            <Twitter className="w-5 h-5 text-gray-500 hover:text-blue-400 cursor-pointer" />
            <Linkedin className="w-5 h-5 text-gray-500 hover:text-blue-700 cursor-pointer" />
            <Instagram className="w-5 h-5 text-gray-500 hover:text-pink-500 cursor-pointer" />
          </div>
        </motion.div>

        {/* Right Box */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="bg-white p-8 rounded-md shadow-md w-full md:w-1/2 max-w-xl"
        >
          <h2 className="text-xl font-semibold mb-4">LEAVE A COMMENT</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                required
                placeholder="Name"
                className="w-full border border-gray-300 px-4 py-2 rounded-md"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              <input
                type="email"
                required
                placeholder="Email"
                className="w-full border border-gray-300 px-4 py-2 rounded-md"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
            <textarea
              required
              placeholder="Message"
              rows={5}
              className="w-full border border-gray-300 px-4 py-2 rounded-md"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            ></textarea>
            <button
              type="submit"
              className="bg-[#374b8c] hover:bg-red-600 text-white px-6 py-2 rounded-md"
            >
              SEND
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
