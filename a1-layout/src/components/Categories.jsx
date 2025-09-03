import { useState } from "react";
import { Icon } from "@iconify/react";

const categories = [
  { name: "Wildlife", image: "/category_1_4.png" },
  { name: "Walking", image: "/category_1_5.png" },
  { name: "Cruises", image: "/category_1_1.png" },
  { name: "Hiking", image: "/category_1_2.png" },
  { name: "Airbirds", image: "/category_1_3.png" },
  { name: "Airbirds", image: "/category_1_3.png" },
  { name: "Walking", image: "/category_1_5.png" },
  { name: "Airbirds", image: "/category_1_3.png" },
  { name: "Airbirds", image: "/category_1_3.png" },
  { name: "Airbirds", image: "/category_1_3.png" },
  { name: "Airbirds", image: "/category_1_3.png" },
  { name: "Airbirds", image: "/category_1_3.png" },
  { name: "Airbirds", image: "/category_1_3.png" },
  { name: "Airbirds", image: "/category_1_3.png" },
  { name: "Airbirds", image: "/category_1_3.png" },
  { name: "Airbirds", image: "/category_1_3.png" },
  { name: "Airbirds", image: "/category_1_3.png" },
  { name: "Airbirds", image: "/category_1_3.png" },
  { name: "Airbirds", image: "/category_1_3.png" },
  { name: "Airbirds", image: "/category_1_3.png" },
  { name: "Airbirds", image: "/category_1_3.png" },
];

function Categories() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const itemsPerPage = 5;
  const totalSlides = Math.ceil(categories.length / itemsPerPage);

  const handleDotClick = (index) => {
    setCurrentSlide(index);
  };

  const startIndex = currentSlide * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const displayedCategories = categories.slice(startIndex, endIndex);

  return (
    <section className="py-20 bg-white">
      <div className="text-center">
        <p className="font-montez italic text-darkblue mb-2 text-[40px]">
          Wonderful Place For You
        </p>
        <h2 className="font-manrope font-bold mb-10 text-darkblue text-[48px]">
          Tour Categories
        </h2>
      </div>

      <div className="flex justify-start items-center gap-6 overflow-x-hidden px-4 md:px-16">
        {displayedCategories.map((category, index) => {
          const globalIndex = startIndex + index;
          return (
            <div key={globalIndex} className="flex-shrink-0 w-64">
              <div className="relative overflow-hidden rounded-3xl">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-80 object-cover transform hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0"></div>
              </div>
              <div className="mt-4 text-center">
                <h3 className="text-xl font-bold text-darkblue">
                  {category.name}
                </h3>
                <a className="text-sm text-gray-500">See More</a>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-center gap-3 mt-8">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <button
            key={index}
            onClick={() => handleDotClick(index)}
            className={`h-4 w-4 rounded-full border border-gray-400 ${
              index === currentSlide
                ? "bg-cyan-500 border-cyan-500"
                : "bg-transparent"
            }`}
          ></button>
        ))}
      </div>
    </section>
  );
}

export default Categories;
