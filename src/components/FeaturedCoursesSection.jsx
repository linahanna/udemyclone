import React from 'react';
import TopicCard from './TopicCard'; 

const featuredTopics = [
  {
    title: "Generative AI",
    enrollment: "17M",
    imageSrc: "Screenshot 2025-11-20 114331.png", 
    alt: "Generative AI illustration on a tablet",
  },
  {
    title: "IT Certifications",
    enrollment: "14M",
    imageSrc: "Screenshot 2025-11-20 114504.png",
    alt: "Yellow trophy icon",
  },
  {
    title: "Data Science",
    enrollment: "8.1M",
    imageSrc: "Screenshot 2025-11-20 114559.png", 
    alt: "Abstract data visualization illustration",
  },
];

export default function FeaturedCoursesSection() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center">

          <div className="lg:w-1/3 pr-10 mb-10 lg:mb-0">
            <h2 className="text-5xl font-bold tracking-tight leading-tight text-gray-900">
              Learn essential career and life skills
            </h2>
            <p className="mt-5 text-lg text-gray-600">
              Udemy helps you build in-demand skills fast and advance your career in a changing job market.
            </p>
          </div>

          <div className="lg:w-2/3 flex space-x-6 pb-4 snap-x snap-mandatory scroll-smooth md:pl-0 lg:pl-6">
            {featuredTopics.map((topic, index) => (
              <div key={index}>
                <TopicCard {...topic} />
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center items-center mt-10">
            <button className="p-2 border border-gray-300 rounded-full text-gray-500 hover:bg-gray-100 transition mr-2">
                &lt;
            </button>

            <div className="flex space-x-2 mx-4">
                <div className="w-2 h-2 rounded-full bg-purple-700" /> 
                <div className="w-2 h-2 rounded-full bg-gray-300" />
                <div className="w-2 h-2 rounded-full bg-gray-300" />
            </div>

            <button className="p-2 border border-gray-300 rounded-full text-gray-500 hover:bg-gray-100 transition ml-2">
                &gt;
            </button>
        </div>

      </div>
    </section>
  );
}