import { Search, ShoppingCart, Globe } from 'lucide-react';

export default function UdemyNavbar() {
  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">

            <div className="flex items-center gap-8">
              <a href="/" className="flex items-center">
                <span className="text-3xl font-extrabold text-[#401b9c] tracking-tighter">
                  udemy
                </span>
              </a>

              <a
                href="#"
                className="hidden md:block text-sm font-semibold text-gray-900 hover:text-[#401b9c] transition"
              >
                Explore
              </a>
            </div>

            <div className="flex-1 max-w-3xl mx-8">
              <div className="relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-500" size={22} />
                <input
                  type="text"
                  placeholder="Search for anything"
                  className="w-full pl-14 pr-6 py-3.5 bg-gray-50 border border-gray-300 rounded-full text-sm placeholder-gray-500 focus:outline-none focus:border-[#401b9c] focus:ring-2 focus:ring-purple-200 transition-all hover:border-gray-400"
                />
              </div>
            </div>

            <div className="flex items-center gap-6 text-sm font-semibold">
              <a href="#" className="hidden lg:block hover:text-[#401b9c] transition">
                Plans & Pricing
              </a>
              <a href="#" className="hidden xl:block hover:text-[#401b9c] transition">
                Udemy Business
              </a>
              <a href="#" className="hover:text-[#401b9c] transition">
                Teach on Udemy
              </a>

              <button className="p-2 hover:bg-gray-100 rounded-full transition">
                <ShoppingCart size={24} className="text-gray-800" />
              </button>

              <button className="px-5 py-2.5 border border-[#401b9c] text-[#401b9c] font-bold hover:bg-gray-50 transition">
                Log in
              </button>

              <button className="px-5 py-2.5 bg-[#401b9c] text-white font-bold hover:bg-[#2d1180] transition shadow-sm">
                Sign up
              </button>

              <button className="p-2.5 border border-black hover:bg-gray-50 transition rounded">
                <Globe size={22} className="text-gray-800" />
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}