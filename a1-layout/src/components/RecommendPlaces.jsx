import React, { useState } from "react";
import { Icon } from "@iconify/react";

const destinations = [
  {
    name: "Ghorepani Poon Hill Trek",
    location: "Bhutan, India, Pokhara",
    price: "$569.00",
    duration: "5",
    image: "tour_box_1.png",
  },
  {
    name: "Langtang Valley Trekking",
    location: "Bhutan, India, Pokhara",
    price: "$600.00",
    duration: "6",
    image: "tour_box_2.png",
  },
  {
    name: "Short Trek around Pokhara",
    location: "Bhutan, India, Pokhara",
    price: "$250.00",
    duration: "6",
    image: "tour_box_3.png",
  },
  {
    name: "Island Peak Climbing",
    location: "Nepal, Pokhara, Tibet",
    price: "$569.00",
    duration: "3",
    image: "tour_box_4.png",
  },
];

function PopularDestination() {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <section className="relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1/2 bg-blue-100 z-0"></div>

      <div className="container mx-auto px-4 text-center relative z-10 py-20">
        <p className="font-montez italic text-darkblue mb-2 text-[40px]">
          Best Recommended Places
        </p>
        <h2 className="font-manrope font-bold mb-4 text-darkblue text-[48px]">
          Popular Destination we offer for all
        </h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>

        <div className="relative w-full overflow-hidden">
          <div className="flex transition-transform duration-500 ease-in-out gap-8 justify-center">
            {destinations.map((destination, index) => (
              <div
                key={index}
                className={`flex-none w-[287px] bg-white rounded-3xl overflow-hidden shadow-lg transition-all duration-500 ease-in-out transform ${
                  index >= currentIndex && index < currentIndex + 4
                    ? "scale-100 opacity-100"
                    : "scale-90 opacity-0"
                }`}
                style={{
                  transform: `translateX(-${currentIndex * 286}px) ${
                    index >= currentIndex && index < currentIndex + 4
                      ? "scale(1) rotate(0)"
                      : "scale(0.9) rotate(6deg)"
                  }`,
                }}
              >
                <div className="relative h-64 overflow-hidden rounded-t-3xl">
                  <div className="absolute inset-0 w-full h-full">
                    <img
                      src={destination.image}
                      alt={destination.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>

                <div className="p-6 text-left">
                  <h3 className="text-xl font-bold text-darkblue mb-1">
                    {destination.name}
                  </h3>
                  <p className="text-gray-500 text-sm flex items-center mb-2">
                    <Icon icon="mage:location" className="mr-1 text-gray-400" />
                    {destination.location}
                  </p>

                  <p className="text-black text-xl font-bold flex items-center">
                    {destination.price}
                    <span className="text-sm font-normal text-gray-500 ml-1">
                      /Person
                    </span>
                  </p>

                  <div className="flex justify-between items-center border-gray-200 pt-4">
                    <div className="text-darkblue flex items-center">
                      <Icon className="mr-1" icon="mdi:clock-outline"></Icon>
                      {destination.duration}
                      <span className="font-normal text-gray-500 ml-1">
                        Days
                      </span>
                    </div>
                    <button className="bg-white text-darkblue px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-darkblue hover:text-white transition-colors">
                      Book Now <Icon icon="guidance:left-arrow" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-3 mt-8">
          {destinations.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-4 h-4 rounded-full border border-gray-400 ${
                index === currentIndex ? "bg-cyan-500" : "bg-white"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default PopularDestination;
