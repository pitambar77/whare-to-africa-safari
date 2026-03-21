import React, { useState, useRef, useEffect } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

const TripHighlights = ({ highlights = [] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sliderRef = useRef(null);

  // Cards per view
  const getCardsPerView = () => {
    if (window.innerWidth < 640) return 1;
    if (window.innerWidth < 1024) return 2;
    return 3;
  };

  const [cardsPerView, setCardsPerView] = useState(getCardsPerView());

  useEffect(() => {
    const handleResize = () => setCardsPerView(getCardsPerView());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!highlights.length) return null;

  const totalCards = highlights.length;
  const maxIndex = Math.max(0, totalCards - cardsPerView);

  const goToPrevious = () => setCurrentIndex((prev) => Math.max(0, prev - 1));

  const goToNext = () =>
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));

  // Swipe
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const handleTouchStart = (e) => (touchStartX.current = e.touches[0].clientX);
  const handleTouchMove = (e) => (touchEndX.current = e.touches[0].clientX);
  const handleTouchEnd = () => {
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) goToNext();
    if (distance < -50) goToPrevious();
  };

  return (
    <section className="bg-white py-8 md:py-12 font-cormorant">
      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 md:px-10 lg:px-16 xl:px-0">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-normal text-[#636363]">
            Trip Highlights
          </h2>
          <p className="mt-4 text-lg font-quicksand text-gray-600">
            The must-do experiences you can cross off your bucket list
          </p>
        </div>

        {/* Navigation */}
        <div className="flex justify-end mb-6">
          <div className="flex space-x-2">
            <button
              onClick={goToPrevious}
              disabled={currentIndex === 0}
              className="p-3 rounded-full border border-[#aaa086] text-[#aaa086]
              disabled:opacity-50"
            >
              <IoIosArrowBack />
            </button>
            <button
              onClick={goToNext}
              disabled={currentIndex >= maxIndex}
              className="p-3 rounded-full border border-[#aaa086] text-[#aaa086]
              disabled:opacity-50"
            >
              <IoIosArrowForward />
            </button>
          </div>
        </div>

        {/* Slider */}
        <div
          ref={sliderRef}
          className="overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div
            className="flex gap-8 transition-transform duration-700"
            style={{
              transform: `translateX(-${
                currentIndex *
                (sliderRef.current?.offsetWidth / cardsPerView || 0)
              }px)`,
            }}
          >
            {highlights.map((item, i) => (
              <div key={i} className="flex-none w-full sm:w-1/2 lg:w-1/3 py-2">
                <div className="bg-white rounded-md shadow-sm overflow-hidden h-full flex flex-col">
                  <div className="relative">
                    <img
                      src={item.tripHighlightImage}
                      alt={item.title}
                      className="w-full h-60 object-cover"
                    />
                    {item.status === "Include" && (
                      <span className="absolute top-3 left-3 bg-[#ae9d71] text-white text-xs font-semibold px-3 py-1 rounded">
                        Included Experience
                      </span>
                    )}
                  </div>

                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-semibold text-[#636363] mb-4">
                      {item.title}
                    </h3>
                    <p className="text-[#636363] font-quicksand mb-4 flex-grow">
                      {item.description}
                    </p>
                    {/* <div className="text-sm font-semibold pt-2 border-t">
                      {item.status === "Include" ? "INCLUDED" : "OPTIONAL"}
                    </div> */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-3 h-3 rounded-full ${
                i === currentIndex ? "bg-[#ae9d71]" : "bg-[#dbdad6]"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TripHighlights;
