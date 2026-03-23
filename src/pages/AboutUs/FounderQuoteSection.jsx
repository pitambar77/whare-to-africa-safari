import React, { useState } from "react";
import { FaPlay, FaTimes } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const FounderQuoteSection = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className=" text-[#1a1a1a] max-w-[1300px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16 xl:px-0 py-8 sm:py-10 md:py-16">
      <div className=" flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
        {/* Left: Image with Play Button */}
        <div className="relative rounded-sm overflow-hidden shadow-sm w-full md:w-[56%] ">
          <img
            src="/about-us-3.webp"
            alt="Timbuktu Travel Video"
            className="w-full h-full sm:h-[320px] md:h-[420px] object-cover"
          />
          {/* Play Button */}
          <button
            onClick={() => setIsOpen(true)}
            className="absolute inset-0 flex items-center justify-center group"
          >
            <div className="bg-black/70 hover:bg-black transition-colors duration-300 p-4 rounded-full">
              <FaPlay className="text-white text-xl md:text-2xl group-hover:scale-110 transition-transform duration-300" />
            </div>
          </button>
        </div>

        {/* Right: Quote + Description */}
        <div className="space-y-4 w-full md:w-[40%]">
          <blockquote className="text-base sm:text-xl md:text-2xl font-cormorant font-medium leading-relaxed  relative text-[#636363]">
            <span className="absolute -left-2 -top-2 md:-left-3 md:-top-3 font-cormorant text-2xl md:text-5xl ">“</span>
            Where to Africa began with a belief that travel planning should feel clear, engaging, and supportive, combining local knowledge, smart tools, and honest guidance so travellers feel confident from first conversation through final moments experienced in remarkable destinations across Africa without confusion, pressure, unnecessary complexity along the way.

            <span className="text-2xl md:text-5xl  font-cormorant  align-top">”</span>
          </blockquote>

          <p className="text-gray-700 leading-relaxed">
            Discover how our planning approach makes African travel simpler, clearer, and more rewarding.
          </p>

          <div>
            <p className="font-semibold font-quicksand text-sm md:text-lg mb-2">John McMillan</p>
            <p className="text-gray-600 font-quicksand text-sm">CEO, Where to Africa</p>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {/* <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="relative w-[90%] md:w-[80%] aspect-video rounded-lg overflow-hidden shadow-lg">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/Scxs7L0vhZ4?autoplay=1"
                title="Timbuktu Travel Video"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>

              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-3 right-3 bg-black/60 hover:bg-black/80 p-2 rounded-full text-white transition"
              >
                <FaTimes />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence> */}
       <AnimatePresence>
    {isOpen && (
      <motion.div
        className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="relative w-full md:w-[80%] aspect-video rounded-lg overflow-hidden shadow-lg">

          <iframe
            className="w-full h-full"
            src="https://www.youtube.com/embed/Scxs7L0vhZ4?autoplay=1"
            title="Timbuktu Travel Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />

          {/* Close Button */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-8 right-3 bg-black/60 hover:bg-black/80 p-2 rounded-full text-white transition"
          >
            <FaTimes />
          </button>

        </div>
      </motion.div>
    )}
  </AnimatePresence>
    </section>
  );
};

export default FounderQuoteSection;
