import { useState } from "react";
import { Icon } from "@iconify/react";

const TourGuide = () => {
  const guides = [
    {
      name: "Jane Cooper",
      role: "Tourist Guide",
      image: "team_1_2.png",
    },
    {
      name: "Guy Hawkins",
      role: "Tourist Guide",
      image: "team_1_3.png",
    },
    {
      name: "Jenny Wilson",
      role: "Tourist Guide",
      image: "team_1_4.png",
    },
    {
      name: "Jacob Jones",
      role: "Tourist Guide",
      image: "team_1_1.png",
    },
    {
      name: "Robert Fox",
      role: "Tourist Guide",
      image: "team_1_2.png",
    },
    {
      name: "Kathryn Murphy",
      role: "Tourist Guide",
      image: "team_1_3.png",
    },
    {
      name: "Ronald Richards",
      role: "Tourist Guide",
      image: "team_1_4.png",
    },
    {
      name: "Cody Fisher",
      role: "Tourist Guide",
      image: "team_1_1.png",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerPage = 4;
  const totalSlides = Math.ceil(guides.length / itemsPerPage);

  return (
    <section className="relative py-20 bg-[#ebf7ff] overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-blue-100 bg-repeat opacity-40 z-0"></div>
      <div className="absolute top-8 left-1/4 transform -translate-x-1/2 z-10">
        <Icon
          icon="mdi:hot-air-balloon"
          className="text-4xl text-blue-300 opacity-70"
        />
      </div>
      <div className="absolute top-20 right-1/4 transform translate-x-1/2 z-10">
        <Icon
          icon="mdi:airplane-takeoff"
          className="text-4xl text-blue-300 opacity-70"
        />
      </div>
      <div className="absolute bottom-10 left-1/3 transform -translate-x-1/2 z-10">
        <Icon
          icon="mdi:suitcase-outline"
          className="text-4xl text-blue-300 opacity-70"
        />
      </div>
      <div className="absolute bottom-20 right-1/3 transform translate-x-1/2 z-10">
        <Icon
          icon="mdi:map-marker-outline"
          className="text-4xl text-blue-300 opacity-70"
        />
      </div>
      <div className="absolute top-1/2 left-0 transform -translate-y-1/2 z-10">
        <Icon
          icon="mdi:palm-tree"
          className="text-6xl text-green-300 opacity-70"
        />
      </div>
      <div className="container mx-auto px-4 text-center relative z-10">
        <p className="font-montez italic text-darkblue mb-2 text-3xl md:text-4xl">
          Meet with Guide
        </p>
        <h2 className="font-manrope font-bold mb-12 text-darkblue text-4xl md:text-5xl">
          Tour Guide
        </h2>

        <div className="relative w-full overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out gap-4 justify-center"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {guides.map((guide, index) => (
              <div key={index} className="flex-none w-1/4 px-2">
                <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center text-center group transition-all duration-500 ease-in-out">
                  <div className="w-40 h-40 rounded-full border-4 border-white p-1 flex items-center justify-center -mt-4 mb-6 relative z-20">
                    <img
                      src={guide.image}
                      alt={guide.name}
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>

                  <div className="-mt-12 w-full pt-16 pb-8 px-4 rounded-2xl border-2 bg-cyan-50 flex flex-col items-center relative z-10">
                    <h3 className="text-xl font-bold text-darkblue mb-1">
                      {guide.name}
                    </h3>
                    <p className="text-gray-500 text-sm mb-6">{guide.role}</p>
                    <div className="flex gap-4">
                      <a
                        href="#"
                        className="w-9 h-9 flex items-center justify-center rounded-full border-2 border-cyan-400 text-cyan-500 hover:bg-cyan-400 hover:text-white transition-all duration-300"
                      >
                        <Icon icon="mdi:facebook" className="text-xl" />
                      </a>
                      <a
                        href="#"
                        className="w-9 h-9 flex items-center justify-center rounded-full border-2 border-cyan-400 text-cyan-500 hover:bg-cyan-400 hover:text-white transition-all duration-300"
                      >
                        <Icon icon="mdi:twitter" className="text-xl" />
                      </a>
                      <a
                        href="#"
                        className="w-9 h-9 flex items-center justify-center rounded-full border-2 border-cyan-400 text-cyan-500 hover:bg-cyan-400 hover:text-white transition-all duration-300"
                      >
                        <Icon icon="mdi:instagram" className="text-xl" />
                      </a>
                      <a
                        href="#"
                        className="w-9 h-9 flex items-center justify-center rounded-full border-2 border-cyan-400 text-cyan-500 hover:bg-cyan-400 hover:text-white transition-all duration-300"
                      >
                        <Icon icon="mdi:youtube" className="text-xl" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center items-center mt-8 gap-4">
          <div className="flex gap-2">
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
      </div>
    </section>
  );
};

export default TourGuide;
