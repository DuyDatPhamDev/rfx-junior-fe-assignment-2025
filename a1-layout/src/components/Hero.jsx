import { useState } from "react";
import { Icon } from "@iconify/react";

function HeroSection() {
  const images = ["/Background.png", "/Background1.jpg", "/Background2.jpg"];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const navigateImage = (direction) => {
    if (direction === "up") {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === 0 ? images.length - 1 : prevIndex - 1
      );
    } else {
      setCurrentImageIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }
  };

  return (
    <section
      className="relative bg-cover bg-center h-[700px] flex flex-col items-center transition-all duration-500 ease-in-out"
      style={{ backgroundImage: `url('${images[currentImageIndex]}')` }}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

      <div className="relative z-10 w-full max-w-4xl flex flex-col items-start pt-36">
        <p className="font-montez italic text-[40px] mb-2 text-white">
          Get unforgettable pleasure with us
        </p>
        <h1 className="font-manrope text-6xl font-bold leading-tight text-[80px] mb-8 text-white">
          Explore beauty of <br /> the whole world
        </h1>
        <div className="flex gap-4">
          <button className="bg-cyan-500 text-white px-6 py-3 rounded-full hover:bg-cyan-600 transition flex items-center gap-2">
            Explore Tours <Icon icon="guidance:left-arrow"></Icon>
          </button>
          <button className="flex items-center gap-2 border border-white text-white px-6 py-3 rounded-full hover:bg-white hover:text-cyan-500 transition">
            Our Services <Icon icon="guidance:left-arrow"></Icon>
          </button>
        </div>
      </div>

      <div className="absolute bottom-0 z-20 w-full">
        <div className="bg-white rounded-lg shadow-lg p-6 flex items-center justify-between gap-4 mx-auto max-w-4xl px-4 md:px-8">
          <div className="flex-1 flex items-center gap-2 border-r border-gray-200 pr-4">
            <Icon
              icon="akar-icons:location"
              className="text-lightblue text-xl"
            />
            <select className="appearance-none bg-transparent outline-none w-full text-gray-700">
              <option>Destination</option>
              <option>Tuy Hoa</option>
              <option>Phu Yen</option>
            </select>
            <Icon icon="ri:arrow-down-s-line" className="text-black" />
          </div>
          <div className="flex-1 flex items-center gap-2 border-r border-gray-200 pr-4">
            <Icon icon="healthicons:bike" className="text-lightblue text-3xl" />
            <select className="appearance-none bg-transparent outline-none w-full text-gray-700">
              <option>Activity</option>
              <option>Hiking</option>
              <option>Swimming</option>
            </select>
            <Icon icon="ri:arrow-down-s-line" className="text-black" />
          </div>
          <div className="flex-1 flex items-center gap-2 border-r border-gray-200 pr-4">
            <Icon
              icon="mdi:clock-outline"
              className="text-lightblue text-2xl"
            />
            <select className="appearance-none bg-transparent outline-none w-full text-gray-700">
              <option>0 Days - 6 Days</option>
              <option>0 Days - 6 Days</option>
              <option>0 Days - 6 Days</option>
            </select>
            <Icon icon="ri:arrow-down-s-line" className="text-black" />
          </div>
          <div className="flex-1 flex items-center gap-2 border-r border-gray-200 pr-4">
            <Icon
              icon="f7:money-dollar-circle"
              className="text-lightblue text-2xl"
            />
            <select className="appearance-none bg-transparent outline-none w-full text-gray-700">
              <option>$200 - $580</option>
              <option>$200 - $580</option>
              <option>$200 - $580</option>
            </select>
            <Icon icon="ri:arrow-down-s-line" className="text-black" />
          </div>
          <button className="bg-cyan-500 text-white px-8 py-3 rounded-full hover:bg-cyan-600 transition">
            Search
          </button>
        </div>
      </div>

      <div className="absolute top-1/2 right-4 -translate-y-1/2 flex flex-col items-center gap-2 z-20">
        <button
          onClick={() => navigateImage("up")}
          className="bg-gray/20 hover:bg-white/40 text-white p-2 rounded-full focus:outline-none"
        >
          <Icon icon="guidance:up-arrow" className="text-xl" />
        </button>
        <div className="flex flex-col gap-3 my-2">
          {images.map((_, index) => (
            <div
              key={index}
              className={`h-6 w-0.5 rounded-full ${
                index === currentImageIndex ? "bg-cyan-500" : "bg-white"
              }`}
            ></div>
          ))}
        </div>
        <button
          onClick={() => navigateImage("down")}
          className="bg-gray/20 hover:bg-white/40 text-white p-2 rounded-full focus:outline-none"
        >
          <Icon icon="guidance:down-arrow" className="text-xl" />
        </button>
      </div>
    </section>
  );
}

export default HeroSection;
