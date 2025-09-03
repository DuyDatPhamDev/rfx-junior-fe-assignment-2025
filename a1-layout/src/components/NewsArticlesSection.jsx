import React from "react";
import { Icon } from "@iconify/react";

const articles = [
  {
    image: "blog-1-3.png",
    date: "Jul 10, 2024",
    readTime: "3 Min Read",
    title: "Enrich Your Mind Envision Your Future Education for Success",
  },
  {
    image: "blog-1-2.png",
    date: "Jul 10, 2024",
    readTime: "3 Min Read",
    title: "Exploring The Green Spaces Of Realer Residence Harmony with",
  },
  {
    image: "blog-1-1.png",
    date: "Jul 09, 2024",
    readTime: "3 Min Read",
    title: "Living sustainability: A day in the life atrealer residence",
  },
];

const NewsArticlesSection = () => {
  return (
    <section className="relative py-20 bg-blue-100 font-sans">
      <div className="absolute top-1/4 left-5 transform -translate-y-1/2 z-0 opacity-40">
        <Icon icon="mdi:airballoon" className="text-5xl text-blue-200" />
      </div>
      <div className="absolute bottom-1/4 left-10 z-0 opacity-40">
        <Icon
          icon="mdi:airballoon-outline"
          className="text-6xl text-blue-200"
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex justify-between items-end mb-12">
          <div>
            <p className="font-montez italic text-black mb-2 text-2xl">
              About Us Restaurant
            </p>
            <h2 className="font-bold font-manrope text-4xl text-gray-800">
              News & Articles From Tourm
            </h2>
          </div>
          <a
            href="#"
            className="flex items-center text-black font-semibold border border-black rounded-full px-4 py-2 hover:bg-blue-500 hover:text-white transition-colors duration-300"
          >
            See More Articles
            <Icon icon="mdi:arrow-right" className="ml-2" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <div key={index}>
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="mt-4 w-full">
                <div className="flex items-center text-gray-500 text-sm mb-2">
                  <Icon icon="mdi:calendar-month-outline" className="mr-1" />
                  <span>{article.date}</span>
                  <span className="mx-2">|</span>
                  <Icon icon="mdi:clock-outline" className="mr-1" />
                  <span>{article.readTime}</span>
                </div>
                <h3 className="font-semibold text-lg text-gray-800 mb-4">
                  {article.title}
                </h3>
                <button className="flex items-center text-black font-semibold border-black rounded-full px-4 py-2 hover:bg-blue-500 hover:text-white transition-colors duration-300">
                  Read More
                  <Icon icon="mdi:arrow-right" className="ml-2" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsArticlesSection;
