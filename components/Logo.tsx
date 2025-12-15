import React from 'react';
import { Globe, Leaf } from 'lucide-react';

export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {/* Icon Graphic simulation */}
      <div className="relative w-12 h-12 flex items-center justify-center">
         <div className="absolute inset-0 bg-yellow-500 rounded-full opacity-20"></div>
         <div className="absolute inset-1 border-2 border-yellow-600 rounded-full"></div>
         <Globe className="text-yellow-600 relative z-10" size={24} />
         <Leaf className="text-green-600 absolute bottom-1 right-1 z-20" size={14} fill="currentColor" />
      </div>
      
      {/* Text simulation */}
      <div className="flex flex-col leading-none">
        <span className="text-[10px] text-amber-800 font-bold tracking-widest uppercase mb-0.5">
          Société Générale de Prestations
        </span>
        <div className="bg-amber-900 text-white px-2 py-0.5 rounded-sm inline-block shadow-sm">
           <span className="text-xl font-black tracking-wide font-sans">SOGEPRES</span>
           <span className="text-[8px] align-top ml-0.5 text-yellow-400">SARL</span>
        </div>
      </div>
    </div>
  );
};
