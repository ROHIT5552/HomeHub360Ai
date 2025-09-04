"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import appStore from "../../assets/images/apple-store-icon.png"; 
import googlePlay from "../../assets/images/playstore-icon.png"; 

const DownloadSection = () => {
  return (
    <section className="bg-[#374b8c] text-white text-center py-16 px-4">
      <h2 className="text-2xl sm:text-3xl font-semibold mb-4">NOW AVAILABLE</h2>
      <div className="w-16 h-1 bg-white mx-auto mb-6" />
      <p className="max-w-xl mx-auto mb-10 text-sm sm:text-base">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed eiusmod
        tempor incididunt ut labore et dolore magna aliqua enim.
      </p>

      <div className="flex justify-center gap-6 mt-4">
        <motion.div
          initial={{ x: "-100%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <Image
            src={appStore}
            alt="App Store"
            width={160}
            height={50}
            className="cursor-pointer"
          />
        </motion.div>

        <motion.div
          initial={{ x: "100%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <Image
            src={googlePlay}
            alt="Google Play"
            width={160}
            height={50}
            className="cursor-pointer"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default DownloadSection;
