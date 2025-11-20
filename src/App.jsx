import { useState } from 'react';
import { Search, ShoppingCart, Globe, ChevronDown, Menu } from 'lucide-react';
import UdemyNavbar from './components/NavBar';
import FeaturedCoursesSection from './components/FeaturedCoursesSection';
import SkillsPortion from './components/SkillsPortion';
import ButtonBanner from './components/ButtonBanner';
 

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const categories = [
    "Development", "Business", "Finance & Accounting", "IT & Software",
    "Office Productivity", "Personal Development", "Design", "Marketing",
    "Lifestyle", "Photography & Video", "Health & Fitness", "Music"
  ];

  const featuredCourses = [
    { title: "The Complete 2025 Web Development Bootcamp", instructor: "Dr. Angela Yu", rating: 4.7, reviews: 378492, price: 449.99, discounted: 12.99, bestseller: true },
    { title: "React - The Complete Guide 2025 (incl Hooks, Router, Redux)", instructor: "Maximilian Schwarzmüller", rating: 4.8, reviews: 198273, price: 549.99, discounted: 13.99 },
    { title: "Python for Data Science and Machine Learning Bootcamp", instructor: "Jose Portilla", rating: 4.6, reviews: 142857, price: 499.99, discounted: 11.99, bestseller: true },
    { title: "The Ultimate MySQL Bootcamp: Go from SQL Beginner to Expert", instructor: "Colt Steele", rating: 4.7, reviews: 98765, price: 399.99, discounted: 10.99 },
  ];

  return (
    <>
      <UdemyNavbar />
      <img src="Screenshot 2025-11-20 095259.png" alt="Banner" className="w-full" />
      <FeaturedCoursesSection />
      <ButtonBanner/>
      <SkillsPortion/>
      <img src="Screenshot 2025-11-20 110631.png" alt="Banner" className="w-full" />
    </>
  );
}

export default App;