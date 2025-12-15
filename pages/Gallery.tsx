import React, { useState } from 'react';
import { X, ZoomIn, Filter } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';

// Enhanced image data with categories
const GALLERY_IMAGES = [
  { id: 1, src: "https://picsum.photos/id/1062/1200/800", title: "Récoltes Abondantes", category: "Plantation" },
  { id: 2, src: "https://picsum.photos/id/292/1200/800", title: "Stockage des Engrais", category: "Usine" },
  { id: 3, src: "https://picsum.photos/id/766/1200/800", title: "Equipe sur le terrain", category: "Equipe" },
  { id: 4, src: "https://picsum.photos/id/159/1200/800", title: "Formation Agricole", category: "Formation" },
  { id: 5, src: "https://picsum.photos/id/429/1200/800", title: "Livraison Coopérative", category: "Logistique" },
  { id: 6, src: "https://picsum.photos/id/511/1200/800", title: "Plantation de Cacao", category: "Plantation" },
  { id: 7, src: "https://picsum.photos/id/433/1200/800", title: "Contrôle Qualité", category: "Usine" },
  { id: 8, src: "https://picsum.photos/id/338/1200/800", title: "Réunion Partenaire", category: "Equipe" },
];

const CATEGORIES = ["Tous", "Plantation", "Usine", "Equipe", "Formation"];

export const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<typeof GALLERY_IMAGES[0] | null>(null);
  const [filter, setFilter] = useState("Tous");

  const filteredImages = filter === "Tous" 
    ? GALLERY_IMAGES 
    : GALLERY_IMAGES.filter(img => img.category === filter);

  return (
    <div className="animate-fade-in min-h-screen bg-gray-50">
       <div className="bg-gray-900 py-24 relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Galerie Terrain</h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Plongez au cœur de nos opérations. De la pépinière à l'usine de transformation, découvrez SOGEPRES en images.
          </p>
        </div>
      </div>

      <section className="py-12">
        <div className="container mx-auto px-4">
          
          {/* Filter Bar */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                  filter === cat 
                    ? 'bg-green-600 text-white shadow-lg scale-105' 
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredImages.map((img) => (
              <div 
                key={img.id} 
                onClick={() => setSelectedImage(img)}
                className="group relative overflow-hidden rounded-xl shadow-md cursor-pointer aspect-[4/3] bg-gray-200"
              >
                <SmartImage 
                  src={img.src} 
                  alt={img.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                />
                
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4">
                  <ZoomIn className="text-white mb-2 scale-0 group-hover:scale-100 transition-transform duration-300 delay-100" size={32} />
                  <h3 className="text-white font-bold text-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-100 text-center">
                    {img.title}
                  </h3>
                  <span className="text-green-400 text-xs uppercase tracking-wider mt-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-150">
                    {img.category}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {filteredImages.length === 0 && (
            <div className="text-center py-20 text-gray-400">
              <p>Aucune image dans cette catégorie.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors bg-white/10 p-2 rounded-full hover:bg-white/20"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>
          
          <div 
            className="max-w-5xl w-full max-h-[90vh] relative flex flex-col items-center" 
            onClick={e => e.stopPropagation()}
          >
            <img 
              src={selectedImage.src} 
              alt={selectedImage.title} 
              className="max-w-full max-h-[80vh] object-contain rounded-sm shadow-2xl"
            />
            <div className="bg-white/10 backdrop-blur-md text-white px-6 py-4 rounded-b-xl w-full mt-4 max-w-2xl text-center">
              <h3 className="text-2xl font-bold">{selectedImage.title}</h3>
              <p className="text-green-300 text-sm mt-1 uppercase tracking-widest">{selectedImage.category}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};