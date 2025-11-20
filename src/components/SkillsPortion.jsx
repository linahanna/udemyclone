import React, { useState } from 'react';
import { Star, ArrowRight } from 'lucide-react';

const courseCategories = [
  "Artificial Intelligence (AI)", 
  "Python", 
  "Microsoft Excel", 
  "AI Agents & Agentic AI", 
  "Digital Marketing", 
  "Amazon AWS"
];

const coursesData = [
  {
    title: "The AI Engineer Course 2025: Complete AI Engineer Bootcamp",
    instructor: "365 Careers",
    rating: 4.6,
    reviews: "11,726 ratings",
    price: "££309.99",
    oldPrice: "££349.99",
    tag: "Bestseller",
    imageType: "illustration", 
  },
  {
    title: "Intro to AI Agents and Agentic AI",
    instructor: "365 Careers",
    rating: 4.4,
    reviews: "1,727 ratings",
    price: "££309.99",
    oldPrice: "££349.99",
    tag: "Bestseller",
    imageType: "photo",
  },
  {
    title: "Artificial Intelligence for Business + ChatGPT Prize [2025]",
    instructor: "Hadelin de Ponteves, Kirill Eremenko...",
    rating: 4.4,
    reviews: "4,866 ratings",
    price: "££579.99",
    oldPrice: "££719.99",
    tag: "Premium",
    imageType: "abstract", 
  },
  {
    title: "AI Engineer Explorer Certification Course",
    instructor: "School of AI",
    rating: 4.5,
    reviews: "187 ratings",
    price: "££309.99",
    oldPrice: "££349.99",
    tag: "Premium",
    imageType: "certificate", 
  },
];

const CertificateIcon = () => (
  <div className="flex items-center justify-center h-full w-full bg-[#f8e1c6] rounded-t-lg">
    <div className="relative w-2/3 h-2/3 bg-transparent border-4 border-amber-600 rounded-lg shadow-inner flex items-center justify-center">
      <svg className="w-16 h-16 text-amber-800" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 3h10a2 2 0 012 2v14a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2z"></path>
        <circle cx="12" cy="12" r="3"></circle>
      </svg>

      <div className="absolute -bottom-4 right-1/2 translate-x-1/2 p-2 bg-amber-800 rounded-full">
        <Star size={18} fill="white" className="text-white" />
      </div>
      <div className="absolute top-2 right-2 w-4 h-5 border-2 border-amber-600 rounded-sm"></div>
    </div>
  </div>
);


const CourseCard = ({ course }) => {
  let imageContent;
  const imageClasses = "w-full h-full object-cover rounded-t-lg";

  switch (course.imageType) {
    case 'illustration':
      imageContent = (
        <img 
          src="Screenshot 2025-11-20 111340.png" 
          alt="AI Illustration" 
          className={imageClasses} 
        />
      );
      break;
    case 'photo':
      imageContent = (
        <img 
          src="Screenshot 2025-11-20 113134.png" 
          alt="Instructor Photo" 
          className={imageClasses} 
        />
      );
      break;
    case 'abstract':
      imageContent = (
        <div className="h-full w-full bg-purple-700 flex items-center justify-center rounded-t-lg">
          <img 
            src="Screenshot 2025-11-20 113529.png" 
            alt="Abstract AI" 
            className={imageClasses + " opacity-50"} 
          />
        </div>
      );
      break;
    case 'certificate':
  imageContent = (
        <div className="h-full w-full flex items-center justify-center rounded-t-lg">
          <img 
            src="Screenshot 2025-11-20 113704.png" 
            alt="Abstract AI" 
            className={imageClasses + " opacity-50"} 
          />
        </div>);
  }
  
  const tagClass = course.tag === 'Premium' 
    ? "bg-purple-700 text-white px-2 py-0.5 text-xs font-bold rounded" 
    : "bg-amber-100 text-amber-800 px-2 py-0.5 text-xs font-bold rounded";


  return (
    <div className="flex-shrink-0 w-72 md:w-80 border border-gray-200 rounded-lg shadow-sm hover:shadow-lg transition-shadow">
      
      <div className="relative h-40 overflow-hidden rounded-t-lg">
        {imageContent}
        {course.instructor === "365 Careers" && (
          <div className="absolute bottom-2 left-2 px-2 py-1 bg-black/70 text-white text-xs font-semibold rounded">
            365 Careers
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-base font-bold line-clamp-2 min-h-[3rem] hover:text-[#401b9c] transition cursor-pointer">
          {course.title}
        </h3>
        <p className="text-xs text-gray-500 mt-1 line-clamp-1">{course.instructor}</p>

        <div className="flex items-center mt-2 space-x-2">
          {course.tag && (
            <span className={tagClass}>{course.tag}</span>
          )}
          <div className="flex items-center space-x-1">
            <span className="text-sm font-bold text-amber-700">{course.rating}</span>
            <Star size={14} fill="#f59e0b" className="text-[#f59e0b]" />
            <span className="text-xs text-gray-500">({course.reviews.split(' ')[0]})</span>
          </div>
        </div>

        <div className="mt-2 flex items-center space-x-2">
          <span className="text-lg font-bold text-gray-900">{course.price}</span>
          <span className="text-sm text-gray-500 line-through">{course.oldPrice}</span>
        </div>
      </div>
    </div>
  );
};

export default function CourseSection() {
  const [activeTab, setActiveTab] = useState(courseCategories[0]);

  return (
    <section className="py-12 md:py-16">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">
          Skills to transform your career and life
        </h2>
        <p className="text-lg text-gray-600 mb-8">
          From critical skills to technical topics, Udemy supports your professional development.
        </p>

        <div className="flex overflow-x-auto border-b border-gray-300 mb-8">
          {courseCategories.map((category) => (
            <button
              key={category}
              className={`flex-shrink-0 px-4 py-3 text-lg font-bold border-b-2 transition-all ${
                activeTab === category
                  ? "border-[#401b9c] text-[#401b9c]"
                  : "border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-400"
              }`}
              onClick={() => setActiveTab(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="relative">
          <div className="flex overflow-x-scroll space-x-6 pb-4 md:pb-8">
            {coursesData.map((course, index) => (
              <CourseCard key={index} course={course} />
            ))}
          </div>

          <button className="absolute top-1/2 right-0 transform -translate-y-1/2 p-3 bg-white rounded-full shadow-lg border border-gray-200 hover:bg-gray-50 transition hidden md:block">
            <ArrowRight size={24} className="text-gray-700" />
          </button>
        </div>

        <div className="mt-8">
          <a 
            href="#" 
            className="text-[#401b9c] font-bold hover:text-[#2d1180] transition flex items-center space-x-1"
          >
            <span>Show all Artificial Intelligence (AI) courses</span>
            <ArrowRight size={18} />
          </a>
        </div>

      </div>
    </section>
  );
}