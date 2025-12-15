import React, { useState } from 'react';
import { PRODUCTS } from '../constants';
import { Check, ArrowRight, Eye, X, Leaf, Info } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SmartImage } from '../components/SmartImage';
import { Product } from '../types';

export const Products: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div className="animate-fade-in">
      <div className="bg-amber-600 py-24 relative overflow-hidden">
         {/* Background pattern */}
         <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-black text-white mb-6">Nos Solutions</h1>
          <p className="text-amber-100 max-w-2xl mx-auto text-xl font-light">
            Une gamme complète pour transformer l'agriculture et revaloriser le cacao.
          </p>
        </div>
      </div>

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 space-y-32">
          {PRODUCTS.map((product, index) => (
            <div key={product.id} className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-16 items-center`}>
              
              {/* Image Side */}
              <div className="w-full md:w-1/2">
                <div className="relative group cursor-pointer" onClick={() => setSelectedProduct(product)}>
                   <div className="absolute -inset-4 bg-gradient-to-r from-green-400 to-amber-500 rounded-2xl opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-500"></div>
                   <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                     <SmartImage 
                      src={product.image} 
                      fallbackSrc="https://picsum.photos/seed/agri/800/600"
                      alt={product.title} 
                      className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                     />
                     <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="bg-white text-gray-900 px-6 py-3 rounded-full font-bold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                          <Eye size={20} /> Aperçu rapide
                        </span>
                     </div>
                   </div>
                   
                   {/* Decorative elements */}
                   <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-lg shadow-lg hidden md:block animate-bounce-slow" style={{ animationDelay: `${index * 0.5}s` }}>
                      <Leaf className="text-green-500" size={32} />
                   </div>
                </div>
              </div>

              {/* Text Side */}
              <div className="w-full md:w-1/2">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold uppercase rounded-full tracking-wide">
                    {index === 0 ? 'Produit Phare' : 'Solution Pro'}
                  </span>
                  <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">#{index + 1}</span>
                </div>
                
                <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 tight-leading">{product.title}</h2>
                <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                  {product.description}
                </p>
                
                <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 mb-10 hover:border-green-200 transition-colors">
                  <h4 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <Info size={18} className="text-green-600" />
                    Points Forts
                  </h4>
                  <ul className="space-y-4">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-4 text-gray-700">
                        <span className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                          <Check size={14} strokeWidth={3} />
                        </span>
                        <span className="font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={() => setSelectedProduct(product)}
                    className="flex-1 bg-gray-100 text-gray-900 px-6 py-4 rounded-xl font-bold hover:bg-gray-200 transition-colors"
                  >
                    Voir Détails
                  </button>
                  <Link 
                    to="/contact" 
                    className="flex-[2] inline-flex items-center justify-center gap-3 bg-gray-900 text-white px-6 py-4 rounded-xl font-bold hover:bg-green-600 transition-colors shadow-lg hover:shadow-green-500/30"
                  >
                    Commander <ArrowRight size={20} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Product Quick View Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSelectedProduct(null)}></div>
          <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative z-10 animate-fade-in-up flex flex-col md:flex-row">
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-20 bg-white/80 p-2 rounded-full hover:bg-white text-gray-500 hover:text-red-500 transition-colors"
            >
              <X size={24} />
            </button>
            
            <div className="md:w-1/2 h-64 md:h-auto bg-gray-100 relative">
               <SmartImage 
                  src={selectedProduct.image} 
                  alt={selectedProduct.title} 
                  className="w-full h-full object-cover"
               />
               <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                 <h3 className="text-white font-bold text-2xl">{selectedProduct.title}</h3>
               </div>
            </div>
            
            <div className="md:w-1/2 p-8 md:p-10 flex flex-col">
              <div className="mb-6">
                <h4 className="text-sm font-bold text-green-600 uppercase tracking-wider mb-2">Description Détaillée</h4>
                <p className="text-gray-600 leading-relaxed">{selectedProduct.description}</p>
                <p className="text-gray-600 mt-4 text-sm">
                  Ce produit est conçu selon les normes internationales les plus strictes pour garantir une efficacité maximale tout en préservant l'écosystème local.
                </p>
              </div>

              <div className="mb-8">
                 <h4 className="text-sm font-bold text-green-600 uppercase tracking-wider mb-3">Spécifications Techniques</h4>
                 <div className="grid grid-cols-2 gap-3">
                    {selectedProduct.features.map((feat, i) => (
                      <div key={i} className="bg-gray-50 p-3 rounded-lg text-sm text-gray-700 border border-gray-100">
                        {feat}
                      </div>
                    ))}
                    <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-700 border border-gray-100">
                        Origine: Côte d'Ivoire
                    </div>
                 </div>
              </div>

              <div className="mt-auto pt-6 border-t border-gray-100 flex gap-4">
                <Link 
                  to="/contact" 
                  className="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-center hover:bg-green-700 shadow-lg shadow-green-200"
                >
                  Demander une cotation
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* CTA Box */}
      <section className="py-24 bg-green-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-green-500 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-amber-500 rounded-full opacity-10 blur-3xl"></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
            <h2 className="text-4xl font-bold mb-6">Besoin d'une solution sur mesure ?</h2>
            <p className="text-green-100 mb-10 max-w-2xl mx-auto text-lg">
              Nos ingénieurs agronomes sont à votre disposition pour analyser vos sols et vous proposer les intrants les plus adaptés.
            </p>
            <Link to="/contact" className="bg-white text-green-900 px-10 py-5 rounded-full font-bold text-lg hover:bg-amber-400 hover:text-amber-900 shadow-2xl transition-all inline-flex items-center gap-2">
              Parler à un expert <ArrowRight size={20} />
            </Link>
        </div>
      </section>
    </div>
  );
};