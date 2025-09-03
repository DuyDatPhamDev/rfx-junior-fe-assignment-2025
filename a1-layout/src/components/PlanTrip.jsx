import React from "react";
import { Icon } from "@iconify/react";

function PlanYourTrip() {
  return (
    <section className=" bg-white relative overflow-hidden pt-8">
      <div className="absolute top-0 left-0 w-full h-full bg-blue-50 opacity-20 -z-10"></div>{" "}
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between gap-12">
          <div className="relative w-full lg:w-[400px] h-[550px] flex-shrink-0">
            <div className="absolute -left-20 top-20 flex flex-col gap-2">
              <img
                src="shape_3.png"
                alt="Hot air balloon large"
                className="w-12 h-auto opacity-70"
              />
              <img
                src="shape_2.png"
                alt="Hot air balloon medium"
                className="w-10 h-auto opacity-50 ml-6 mt-2"
              />
              <img
                src="shape_1.png"
                alt="Hot air balloon small"
                className="w-8 h-auto opacity-30 ml-12 mt-2"
              />
            </div>

            <div
              className="absolute top-0 left-[60px] w-[200px] h-[400px] overflow-hidden shadow-xl 
    rounded-tl-[120px] rounded-bl-[120px] rounded-tr-[120px] rounded-br-none"
            >
              <img
                src="about_1_1.png"
                alt="Man on mountain"
                className="w-full h-full object-cover"
              />
            </div>

            <div
              className="absolute w-[200px] h-[200px] rounded-full overflow-hidden shadow-xl rounded-tl-[120px] rounded-bl-none rounded-tr-[120px] rounded-br-[120px]"
              style={{
                top: "4%",
                left: "280px",
                transform: "translateY(-10%)",
              }}
            >
              <img
                src="about_1_2.png"
                alt="Kayaking"
                className="w-full h-full object-cover"
              />
            </div>

            <div
              className="absolute w-[200px] h-[200px] rounded-full overflow-hidden shadow-xl rounded-tl-[120px] rounded-bl-[120px] rounded-tr-none rounded-br-[120px]"
              style={{
                top: "35%",
                left: "280px",
                transform: "translateY(10%)",
              }}
            >
              <img
                src="about_1_3.png"
                alt="Friends walking"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="w-full lg:w-1/2 text-center lg:text-left lg:ml-20">
            {" "}
            <p className="font-montez italic text-darkblue text-[40px]">
              Let's Go Together
            </p>
            <h2 className="font-manrope font-bold text-darkblue text-[48px]">
              Plan Your Trip <br /> With us
            </h2>
            <p className="text-gray-600 max-w-lg mx-auto lg:mx-0">
              There are many variations of passages of available but the
              majority have suffered alteration in some form, by injected hum
              randomised words which don't look even slightly.
            </p>
            <div className="flex flex-col mb-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 rounded-full text-blue-600">
                  {" "}
                  <img src="bgicon.png" className="h-10 w-10" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-darkblue">
                    Exclusive Trip
                  </h3>
                  <p className="text-gray-600">
                    There are many variations of passages of available but the
                    majority.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 rounded-full text-green-600">
                  <img src="bgicon2.png" className="h-10 w-10" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-darkblue">
                    Professional Guide
                  </h3>
                  <p className="text-gray-600">
                    There are many variations of passages of available but the
                    majority.
                  </p>
                </div>
              </div>
            </div>
            <button className="bg-darkblue text-white px-8 py-3 rounded-full font-semibold hover:bg-cyan-600 transition-colors flex items-center gap-2 mx-auto lg:mx-0">
              Learn More <Icon icon="guidance:left-arrow" />
            </button>
          </div>

          <div className="hidden lg:block w-1/4 relative h-[400px] flex-shrink-0">
            <div
              className="absolute left-24 top-1/2 w-72 h-72 rounded-full bg-blue-200 opacity-30 -z-10"
              style={{ transform: "translateY(-50%)" }}
            ></div>
            <img
              src="about-slide-img.png"
              alt="Man with luggage"
              className="absolute bottom-0 right-0 h-full object-contain"
              style={{ right: "0px", bottom: "0px" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default PlanYourTrip;
