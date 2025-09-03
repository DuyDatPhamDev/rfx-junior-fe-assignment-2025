import React, { useState } from "react";

const destinations = [
  { name: "Island", listing: "22 Listing", image: "/destination_1_1.png" },
  { name: "Nepal", listing: "22 Listing", image: "/destination_1_2.png" },
  { name: "Thailand", listing: "22 Listing", image: "/destination_1_3.png" },
  { name: "Maldives", listing: "22 Listing", image: "/destination_1_4.png" },
  { name: "Vietnam", listing: "22 Listing", image: "/destination_1_5.png" },
];

function PopularDestination() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const getCardStyle = (index) => {
    const total = destinations.length;
    let offset = index - currentIndex;

    if (offset > total / 2) {
      offset -= total;
    } else if (offset < -total / 2) {
      offset += total;
    }

    let translateX = 0;
    let scale = 1;
    let opacity = 0;
    let zIndex = 1;
    let blur = "blur-none";

    if (offset === 0) {
      translateX = 0;
      scale = 1;
      opacity = 1;
      zIndex = 50;
      blur = "blur-none";
    } else if (offset === 1) {
      translateX = 300;
      scale = 0.9;
      opacity = 0.7;
      zIndex = 40;
      blur = "blur-sm";
    } else if (offset === -1) {
      translateX = -300;
      scale = 0.9;
      opacity = 0.7;
      zIndex = 40;
      blur = "blur-sm";
    } else if (offset === 2) {
      translateX = 500;
      scale = 0.8;
      opacity = 0.5;
      zIndex = 30;
      blur = "blur-md";
    } else if (offset === -2) {
      translateX = -500;
      scale = 0.8;
      opacity = 0.5;
      zIndex = 30;
      blur = "blur-md";
    } else {
      opacity = 0;
      zIndex = 1;
      blur = "blur-lg";
    }

    return {
      transform: `translateX(${translateX}px) scale(${scale})`,
      opacity,
      zIndex,
      filter: blur === "blur-none" ? "none" : `blur(2px)`,
    };
  };

  return (
    <section className=" bg-white relative">
      <div className="container mx-auto text-center">
        <p className="font-montez italic text-darkblue mb-2 text-[40px]">
          Top Destination
        </p>
        <h2 className="font-manrope font-bold text-darkblue text-[48px]">
          Popular Destination
        </h2>
      </div>

      <div className="relative w-full flex justify-center items-center h-[500px] overflow-hidden">
        {destinations.map((destination, index) => (
          <div
            key={index}
            className={`absolute w-72 h-96 rounded-3xl overflow-hidden shadow-lg transition-all duration-500 ease-in-out cursor-pointer transform`}
            style={getCardStyle(index)}
            onClick={() => setCurrentIndex(index)}
          >
            <img
              src={destination.image}
              alt={destination.name}
              className={`w-full h-full object-cover ${
                getCardStyle(index).filter
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex flex-col justify-end p-4 text-white">
              <div className="flex justify-between items-center w-full">
                <div>
                  <h3 className="text-xl font-bold">{destination.name}</h3>
                  <p className="text-sm">{destination.listing}</p>
                </div>
                <button className="px-4 py-2 text-white rounded-full text-sm font-semibold flex items-center justify-center gap-2 border border-white">
                  View All <span className="arrow">→</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PopularDestination;
