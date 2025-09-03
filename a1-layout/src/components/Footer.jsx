import React, { useState, useEffect } from "react";
import { Icon } from "@iconify/react";

const Footer = () => {
  const [isVisible, setIsVisible] = useState(false);
  const toggleVisibility = () => {
    if (window.scrollY > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);
  return (
    <footer className="bg-white text-gray-800 font-sans">
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 md:space-x-8">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-bold font-manrope">
              Get Updated The Latest <br /> Newsletter
            </h2>
          </div>
          <div className=" flex flex-col sm:flex-row w-full md:w-auto space-y-4 sm:space-y-0 sm:space-x-4">
            <input
              type="email"
              placeholder="Enter Your Email"
              className="w-full sm:w-80 px-4 py-3 rounded-full border-2 border-gray-300 focus:outline-none focus:border-blue-500 transition-colors duration-300"
            />
            <button className="rounded-full flex items-center justify-center bg-darkblue text-white px-6 py-3 transition-colors duration-300 hover:bg-blue-700">
              Subscribe Now
              <Icon icon="mdi:arrow-right" className="ml-2" />
            </button>
          </div>
        </div>
      </div>
      <hr className="border-gray-200" />

      <div className="container mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="flex flex-col space-y-4">
          <div className="flex items-center space-x-2">
            <img src="logo2.png" className="text-4xl text-blue-500" />
          </div>
          <p className="text-sm text-gray-600">
            Rapidiously myocoordinate cross-platform intellectual capital model.
            Appropriately create interactive infrastructures
          </p>
          <div className="flex space-x-3 text-blue-500">
            <a
              href="#"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-100 hover:bg-blue-200 transition-colors duration-300"
            >
              <Icon icon="mdi:facebook" className="text-xl" />
            </a>
            <a
              href="#"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-100 hover:bg-blue-200 transition-colors duration-300"
            >
              <Icon icon="mdi:twitter" className="text-xl" />
            </a>
            <a
              href="#"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-100 hover:bg-blue-200 transition-colors duration-300"
            >
              <Icon icon="mdi:linkedin" className="text-xl" />
            </a>
            <a
              href="#"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-100 hover:bg-blue-200 transition-colors duration-300"
            >
              <Icon icon="mdi:whatsapp" className="text-xl" />
            </a>
            <a
              href="#"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-blue-100 hover:bg-blue-200 transition-colors duration-300"
            >
              <Icon icon="mdi:instagram" className="text-xl" />
            </a>
          </div>
        </div>

        <div className="flex flex-col space-y-4">
          <h3 className="text-lg font-bold">Quick Links</h3>
          <ul className="space-y-2">
            {["Home", "About Us", "Services", "Tour Guide", "Contact Us"].map(
              (link, index) => (
                <li key={index} className="flex items-center text-gray-600">
                  <Icon
                    icon="mdi:chevron-right"
                    className="text-gray-500 mr-2"
                  />
                  <a
                    href="#"
                    className="hover:text-blue-500 transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>

        <div className="flex flex-col space-y-4">
          <h3 className="text-lg font-bold">Get In Touch</h3>
          <ul className="space-y-3">
            <li className="flex items-center text-gray-600">
              <Icon
                icon="mdi:phone-outline"
                className="text-blue-500 text-xl mr-3"
              />
              <span>
                +01 234 567 890
                <br />
                +09 999 999 999
              </span>
            </li>
            <li className="flex items-center text-gray-600">
              <Icon
                icon="mdi:email-outline"
                className="text-blue-500 text-xl mr-3"
              />
              <span>
                mailinfo00@tours.com
                <br />
                support24@tours.com
              </span>
            </li>
            <li className="flex items-center text-gray-600">
              <Icon
                icon="mdi:map-marker-outline"
                className="text-blue-500 text-xl mr-3"
              />
              <span>789 Inner Lane, Holy park, California, USA</span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col space-y-4">
          <h3 className="text-lg font-bold">Instagram Post</h3>
          <div className="grid grid-cols-3 gap-4">
            <img
              src="gallery_2_1.png"
              alt="Instagram Post 1"
              className="rounded-lg object-cover"
            />
            <img
              src="gallery_2_2.png"
              alt="Instagram Post 2"
              className="rounded-lg object-cover"
            />
            <img
              src="gallery_2_3.png"
              alt="Instagram Post 3"
              className="rounded-lg object-cover"
            />
            <img
              src="gallery_2_4.png"
              alt="Instagram Post 4"
              className="rounded-lg object-cover"
            />
            <img
              src="gallery_2_5.png"
              alt="Instagram Post 5"
              className="rounded-lg object-cover"
            />
            <img
              src="gallery_2_6.png"
              alt="Instagram Post 6"
              className="rounded-lg object-cover"
            />
          </div>
        </div>
      </div>

      <div className="bg-gray-900 text-white py-6">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>Copyright 2025 Tours - All Rights Reserved.</p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <span>We Accept</span>
            <div className="flex space-x-2">
              <img src="cards.png" alt="Card" className="h-6" />
            </div>
          </div>
        </div>
      </div>

      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 transition-opacity duration-300 focus:outline-none ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        aria-label="Scroll to top"
      >
        <img src="Container2.png" className="w-12 h-12" alt="Scroll to top" />
      </button>
    </footer>
  );
};

export default Footer;
