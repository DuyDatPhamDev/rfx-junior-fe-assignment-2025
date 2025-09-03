import React from "react";

export default function Gallery() {
  return (
    <section className="bg-white">
      <div className="container mx-auto px-4 pt-8 text-center">
        <p className="font-montez italic text-darkblue mb-2 text-3xl md:text-4xl">
          Make Your Tour More Pleasure
        </p>
        <h2 className="font-manrope font-bold text-darkblue text-4xl md:text-5xl">
          Recent Gallery
        </h2>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex items-stretch justify-center gap-6 h-[420px]">
          <div className="flex h-full items-center">
            <img
              src="gallery_1_1.png"
              alt="g1"
              className="w-[250px] h-[220px] object-cover rounded-3xl shadow-xl"
            />
          </div>

          <div className="flex h-full flex-col justify-between">
            <img
              src="gallery_1_2.png"
              alt="g2"
              className="w-[260px] h-[200px] object-cover rounded-3xl shadow-xl"
            />
            <img
              src="gallery_1_3.png"
              alt="g3"
              className="w-[260px] h-[200px] object-cover rounded-3xl shadow-xl"
            />
          </div>

          <div className="flex h-full items-center">
            <img
              src="gallery_1_4.png"
              alt="g4"
              className="w-[340px] h-[420px] object-cover rounded-3xl shadow-xl"
            />
          </div>

          <div className="flex h-full flex-col justify-between">
            <img
              src="gallery_1_5.png"
              alt="g5"
              className="w-[260px] h-[200px] object-cover rounded-3xl shadow-xl"
            />
            <img
              src="gallery_1_6.png"
              alt="g6"
              className="w-[260px] h-[200px] object-cover rounded-3xl shadow-xl"
            />
          </div>

          <div className="flex h-full items-center">
            <img
              src="gallery_1_7.png"
              alt="g7"
              className="w-[250px] h-[220px] object-cover rounded-3xl shadow-xl"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 mt-12">
        <div className="flex flex-col items-center self-end ml-96">
          <div className="relative w-40 h-40 rounded-full border-2 border-cyan-500 flex items-center justify-center p-4">
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "linear-gradient(to top, rgba(235, 247, 255, 0.7) 75%, transparent 75%)",
              }}
            ></div>
            <div className="relative z-10 text-center">
              <span className="text-4xl font-bold text-darkblue">97%</span>
              <p className="text-gray-600 text-lg">Retention Rate</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center self-start mr-96 pr-10">
          <div className="relative w-40 h-40 rounded-full border-2 border-cyan-500 flex items-center justify-center p-4">
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "linear-gradient(to top, rgba(235, 247, 255, 0.7) 75%, transparent 75%)",
              }}
            ></div>
            <div className="relative z-10 text-center">
              <span className="text-4xl font-bold text-darkblue">19k</span>
              <p className="text-gray-600 text-lg">Happy Travellers</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center self-start ml-20">
          <div className="relative w-40 h-40 rounded-full border-2 border-cyan-500 flex items-center justify-center p-4">
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "linear-gradient(to top, rgba(235, 247, 255, 0.7) 75%, transparent 75%)",
              }}
            ></div>
            <div className="relative z-10 text-center">
              <span className="text-4xl font-bold text-darkblue">12</span>
              <p className="text-gray-600 text-lg">Years Experience</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center self-end mr-96 pr-96">
          <div className="relative w-40 h-40 rounded-full border-2 border-cyan-500 flex items-center justify-center p-4">
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background:
                  "linear-gradient(to top, rgba(235, 247, 255, 0.7) 75%, transparent 75%)",
              }}
            ></div>
            <div className="relative z-10 text-center">
              <span className="text-4xl font-bold text-darkblue">8k</span>
              <p className="text-gray-600 text-lg">Tour Completed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
