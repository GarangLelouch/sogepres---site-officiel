import React, { useState } from 'react';
import { Lock, MapPin, Mail, Phone, Facebook, Linkedin, Instagram } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  const { content, isAdmin, toggleAdmin } = useContent();
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Company Info */}
          <div className="space-y-4">
            <div className="mb-4 bg-white p-2 rounded-lg inline-block">
               {!logoError ? (
                  <img 
                    src="./logo_sogepres.png" 
                    alt="SOGEPRES" 
                    className="h-12 w-auto object-contain"
                    onError={() => setLogoError(true)}
                  />
                ) : (
                  <Logo className="scale-90 origin-left" />
                )}
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Votre partenaire de confiance pour une agriculture durable et rentable. Qualité, expertise et innovation.
            </p>
            <div className="flex gap-4 pt-4">
              <a href="#" className="text-gray-400 hover:text-green-500 transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-green-500 transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-green-500 transition-colors"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6 border-b border-gray-700 pb-2 inline-block">Liens Rapides</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-400 hover:text-green-500 text-sm">À Propos</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-green-500 text-sm">Nos Produits</Link></li>
              <li><Link to="/gallery" className="text-gray-400 hover:text-green-500 text-sm">Galerie</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-green-500 text-sm">Demander un Devis</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6 border-b border-gray-700 pb-2 inline-block">Contactez-nous</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin size={18} className="text-green-500 mt-0.5 shrink-0" />
                <span>{content.contact.address}</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Phone size={18} className="text-green-500 shrink-0" />
                <span>{content.contact.phone}</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 text-sm">
                <Mail size={18} className="text-green-500 shrink-0" />
                <span>{content.contact.email}</span>
              </li>
            </ul>
          </div>

          {/* Admin / Legal */}
          <div>
             <h3 className="text-lg font-semibold mb-6 border-b border-gray-700 pb-2 inline-block">Administration</h3>
             <p className="text-gray-400 text-sm mb-4">
               Espace réservé à la gestion du contenu du site.
             </p>
             <button 
                onClick={toggleAdmin}
                className={`flex items-center gap-2 text-xs px-3 py-2 rounded border ${isAdmin ? 'bg-red-900 border-red-700 text-white' : 'border-gray-700 text-gray-400 hover:border-gray-500'}`}
             >
               <Lock size={12} />
               {isAdmin ? 'Quitter le mode Admin' : 'Connexion Admin'}
             </button>
             {isAdmin && (
               <div className="mt-2 text-xs text-green-400">
                 ● Mode Édition Activé. Cliquez sur les textes pour modifier.
               </div>
             )}
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} {content.companyName}. Tous droits réservés.</p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white">Mentions Légales</a>
            <a href="#" className="hover:text-white">Politique de Confidentialité</a>
          </div>
        </div>
      </div>
    </footer>
  );
};