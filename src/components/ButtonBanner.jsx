import React from 'react';
import { Zap, ShieldCheck, TrendingUp, Cpu } from 'lucide-react';

const benefits = [
  { text: "Learn AI and more", icon: Cpu, color: "text-[#9773ff]" },
  { text: "Prep for a certification", icon: ShieldCheck, color: "text-green-400" },
  { text: "Practice with AI coaching", icon: Zap, color: "text-yellow-400" },
  { text: "Advance your career", icon: TrendingUp, color: "text-red-400" },
];

const VisualPlaceholder = () => (
  <div className="relative h-full w-full overflow-hidden rounded-r-xl">
    
    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/70 to-purple-600/70 opacity-80" />
    
    <div className="absolute top-1/2 left-1/4 h-[120%] w-[120%] rounded-full bg-purple-500/50 transform -translate-x-1/2 -translate-y-1/2" />

    <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-1/2 h-full bg-cover bg-center rounded-xl overflow-hidden shadow-2xl z-10" 
             style={{ 
                 backgroundImage: "url('Screenshot 2025-11-20 111106.png')",
                 backgroundBlendMode: 'overlay',
             }}>

             <div className="absolute bottom-0 left-0 right-0 p-4 bg-black/30 text-white font-bold text-center">
                 Expert Speaker
             </div>
        </div>
    </div>

    <div className="absolute top-10 right-10 w-24 h-24 bg-white/10 backdrop-blur-sm rounded-xl transform rotate-12 shadow-2xl z-20 flex items-center justify-center">
        <Zap className="w-10 h-10 text-purple-300 fill-purple-300" />
    </div>

    <div className="absolute bottom-5 right-20 w-32 h-16 bg-gray-900 rounded-lg shadow-2xl z-20 flex items-center justify-center border-2 border-gray-700">
        <div className="w-4 h-4 rounded-full bg-white absolute top-2 right-2"></div>
    </div>
  </div>
);


export default function ButtonBanner() {
  return (
    <div className="min-h-[500px] w-full flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 bg-[#1f2127] font-sans">
      
      <div className="max-w-7xl w-full mx-auto bg-[#1f2127] rounded-xl shadow-2xl overflow-hidden">
        
        <div className="grid grid-cols-1 lg:grid-cols-2">
          
          <div className="p-10 md:p-16 text-white">
            <h1 className="text-4xl md:text-5xl font-extrabold leading-snug tracking-tight mb-6">
              Reimagine your career in the AI era
            </h1>
            
            <p className="text-lg text-gray-300 mb-10">
              Future-proof your skills with Personal Plan. Get access to a variety of fresh content from real-world experts.
            </p>

            <div className="grid grid-cols-2 gap-y-6 mb-12">
              {benefits.map((item, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className={`p-1.5 rounded-full ${item.color} bg-white/10 flex-shrink-0 mt-0.5`}>
                    <item.icon size={20} />
                  </div>
                  <span className="text-base font-semibold text-gray-200">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
            
            <button className="px-8 py-3.5 bg-white text-[#1f2127] font-bold rounded-lg hover:bg-gray-200 transition-all shadow-lg">
              Learn more
            </button>
            
            <p className="mt-6 text-sm text-gray-400">
              Starting at ££204.00/month
            </p>
          </div>
    
          <div className="h-full min-h-[400px] lg:min-h-0">
            <VisualPlaceholder />
          </div>
          
        </div>
      </div>
    </div>
  );
}