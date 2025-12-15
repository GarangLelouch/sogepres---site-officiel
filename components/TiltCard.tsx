import React, { useRef, useState } from 'react';
import { SmartImage } from './SmartImage';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface TiltCardProps {
  title: string;
  description: string;
  image: string;
  link: string;
}

export const TiltCard: React.FC<TiltCardProps> = ({ title, description, image, link }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateXValue = ((y - centerY) / centerY) * -10; // Max rotation 10deg
    const rotateYValue = ((x - centerX) / centerX) * 10;

    setRotateX(rotateXValue);
    setRotateY(rotateYValue);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <div className="perspective-1000 h-full">
      <div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transition: 'transform 0.1s ease-out'
        }}
        className="group relative bg-white rounded-xl shadow-xl overflow-hidden h-full border border-gray-100 flex flex-col transform-style-3d hover:shadow-2xl hover:border-green-200"
      >
        <div className="h-56 overflow-hidden relative preserve-3d">
          <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
          <SmartImage 
            src={image} 
            fallbackSrc="https://picsum.photos/seed/agri/800/600"
            alt={title} 
            className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-700"
          />
        </div>
        <div className="p-8 text-left flex-grow bg-white relative z-20">
          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">{title}</h3>
          <p className="text-gray-500 mb-4 text-sm line-clamp-3 leading-relaxed">{description}</p>
          <div className="mt-auto pt-4">
             <Link to={link} className="inline-flex items-center text-green-600 font-bold text-sm hover:underline">
               Voir les détails <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
             </Link>
          </div>
        </div>
      </div>
    </div>
  );
};