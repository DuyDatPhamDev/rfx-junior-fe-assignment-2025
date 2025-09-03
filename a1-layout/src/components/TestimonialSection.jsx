import React, { useState } from "react";
import { Icon } from "@iconify/react";

const testimonials = [
  {
    name: "Angelina Rose",
    role: "Traveler",
    rating: 5,
    quote:
      "Solar panels adorn the roof, harnessing renewable energy to power the home and even feed excess electricity back into the grid. High-performance insulation and triple-glazed",
    image: "testi_2_3.png",
  },
  {
    name: "Andrew Simon",
    role: "Traveler",
    rating: 5,
    quote:
      "A home that perfectly blends sustainability with luxury until discovered Ecoland Residence. The moment I stepped community, I knew it was where I wanted to live.",
    image: "testi_2_1.png",
  },
  {
    name: "Maria Doe",
    role: "Traveler",
    rating: 5,
    quote:
      "The home boasts sleek, contemporary architecture with clean lines and expansive windows, allowing natural light to flood the interior it incorporates pas design principles",
    image: "testi_2_2.png",
  },
  {
    name: "John Smith",
    role: "Traveler",
    rating: 5,
    quote:
      "An amazing experience! The service was top-notch and the views were breathtaking. Highly recommend this tour.",
    image: "testi_2_2.png",
  },
  {
    name: "Emily White",
    role: "Traveler",
    rating: 5,
    quote:
      "Fantastic trip! Everything was well-organized and the guide was very knowledgeable. Can't wait to book my next adventure.",
    image: "testi_2_2.png",
  },
];

const itemsPerPage = 3;

const TestimonialSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const totalSlides = Math.ceil(testimonials.length / itemsPerPage);

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <Icon
          key={i}
          icon="ic:round-star"
          className={`text-xl ${
            i < rating ? "text-yellow-400" : "text-gray-300"
          }`}
        />
      );
    }
    return stars;
  };

  return (
    <section className="relative py-20 bg-white overflow-hidden font-sans">
      <div className="absolute top-1/4 left-1/4 transform -translate-x-1/2 -translate-y-1/2 z-0">
        <Icon icon="mdi:cloud" className="text-6xl text-cyan-300 opacity-20" />
      </div>
      <div className="absolute bottom-1/4 right-1/4 transform translate-x-1/2 translate-y-1/2 z-0">
        <Icon icon="mdi:cloud" className="text-6xl text-cyan-300 opacity-20" />
      </div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <p className="font-montez italic text-black mb-2 text-3xl md:text-4xl">
          Testimonial
        </p>
        <h2 className="font-manrope font-bold mb-12 text-gray-800 text-4xl md:text-5xl">
          What Client Say About us
        </h2>

        <div className="relative w-full overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out gap-8"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)`,
            }}
          >
            {testimonials.map((testimonial, index) => (
              <div key={index} className="flex-none w-full md:w-1/3 p-4">
                <div
                  className="bg-cyan-50 rounded-2xl shadow-xl p-8 transition-all duration-500 ease-in-out h-full flex flex-col justify-between"
                  style={{ minHeight: "280px" }}
                >
                  <div className="relative flex flex-col flex-grow">
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-10 h-10 rounded-full object-cover mr-2"
                        />
                        <div>
                          <h3 className="text-sm font-bold text-gray-800">
                            {testimonial.name}
                          </h3>
                          <p className="text-xs text-gray-500">
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                      <div className="flex">
                        {renderStars(testimonial.rating)}
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed text-left mb-4">
                      {testimonial.quote}
                    </p>
                  </div>
                  <div className="flex justify-center -mb-12">
                    <div className="flex items-center justify-center w-12 h-12 bg-white rounded-full border-2 border-cyan-400">
                      <p className="font-serif text-3xl text-cyan-400">”</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-3 mt-12">
          {Array.from({ length: totalSlides }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`h-4 w-4 rounded-full border border-gray-400 transition-all duration-300 ${
                index === currentIndex
                  ? "bg-cyan-500 border-cyan-500"
                  : "bg-transparent"
              }`}
            ></button>
          ))}
        </div>
      </div>

      <div className="mt-20 container mx-auto px-4 text-center">
        <img src="Container.png" alt="Company Logos" className="mx-auto" />
      </div>
    </section>
  );
};

export default TestimonialSection;
