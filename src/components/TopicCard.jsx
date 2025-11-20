import React from 'react';
import { ArrowRight } from 'lucide-react';

function TopicCard({ title, enrollment, imageSrc, alt }) {
  return (
    <div className="relative flex-shrink-0 w-10 md:w-60 snap-center bg-white shadow-xl rounded-lg overflow-hidden">
      
      <div className="h-48 overflow-hidden">
        <img
          src={imageSrc}
          alt={alt}
          className=" h-full object-cover"
        />
      </div>

      <div className="absolute bottom-0 left-0 right-0 bg-white p-4 mx-1 mb-4 rounded-lg shadow-lg border border-gray-100">
        <a href="#" className="flex justify-between items-center text-gray-900 hover:text-purple-700 transition">
          <div>
            <h3 className="text-xl font-bold">{title}</h3>
            <p className="text-xs text-gray-500 mt-1">
              <span className="font-bold text-gray-800">{enrollment}+</span> learners
            </p>
          </div>
          <ArrowRight className="w-6 h-6 text-purple-700" />
        </a>
      </div>
    </div>
  );
}

export default TopicCard;