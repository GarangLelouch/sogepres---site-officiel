import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';
import { useContent } from '../context/ContentContext';

export const Contact: React.FC = () => {
  const { content } = useContent();
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    // Simulate network request
    setTimeout(() => {
      setFormStatus('success');
      // Reset after a delay
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <div className="animate-fade-in">
       <div className="bg-green-700 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Contactez-nous</h1>
          <p className="text-green-100 max-w-2xl mx-auto text-lg">
            Une question ? Une demande de devis ? Notre équipe est à votre écoute.
          </p>
        </div>
      </div>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
            
            {/* Contact Info Card */}
            <div className="lg:w-1/3 bg-white p-8 rounded-2xl shadow-xl h-fit border-t-4 border-green-600">
              <h3 className="text-2xl font-bold text-gray-900 mb-8">Nos Coordonnées</h3>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 text-green-600 rounded-lg flex items-center justify-center shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Téléphone</p>
                    <p className="text-lg font-semibold text-gray-900">{content.contact.phone}</p>
                    <a href={`https://wa.me/${content.contact.whatsapp}`} className="text-sm text-green-600 font-medium hover:underline flex items-center gap-1 mt-1">
                      <MessageSquare size={14} /> WhatsApp
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-lg flex items-center justify-center shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Email</p>
                    <p className="text-lg font-semibold text-gray-900">{content.contact.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-1">Adresse</p>
                    <p className="text-lg font-semibold text-gray-900">{content.contact.address}</p>
                  </div>
                </div>
              </div>

              {/* Fake Map */}
              <div className="mt-8 bg-gray-200 rounded-xl h-48 w-full flex items-center justify-center text-gray-400 relative overflow-hidden group">
                 <img 
                  src="https://picsum.photos/seed/map/400/200" 
                  alt="Map Placeholder" 
                  className="w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 transition-all"
                />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <span className="bg-white/80 px-4 py-2 rounded-full text-sm font-semibold shadow-sm">
                      Carte Google Maps
                    </span>
                 </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:w-2/3 bg-white p-8 md:p-12 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Envoyez-nous un message</h3>
              <p className="text-gray-500 mb-8">Remplissez le formulaire ci-dessous et nous vous répondrons dans les plus brefs délais.</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nom complet</label>
                    <input type="text" required className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-green-500 focus:bg-white focus:ring-2 focus:ring-green-200 transition-all outline-none" placeholder="Votre nom" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                    <input type="tel" required className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-green-500 focus:bg-white focus:ring-2 focus:ring-green-200 transition-all outline-none" placeholder="Votre numéro" />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input type="email" required className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-green-500 focus:bg-white focus:ring-2 focus:ring-green-200 transition-all outline-none" placeholder="votre@email.com" />
                </div>

                <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">Sujet</label>
                   <select className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-green-500 focus:bg-white focus:ring-2 focus:ring-green-200 transition-all outline-none">
                     <option>Demande de devis</option>
                     <option>Renseignement produit</option>
                     <option>Partenariat</option>
                     <option>Autre</option>
                   </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                  <textarea required rows={5} className="w-full px-4 py-3 rounded-lg bg-gray-50 border border-gray-200 focus:border-green-500 focus:bg-white focus:ring-2 focus:ring-green-200 transition-all outline-none" placeholder="Comment pouvons-nous vous aider ?"></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={formStatus !== 'idle'}
                  className={`w-full py-4 rounded-lg font-bold text-white flex items-center justify-center gap-2 transition-all ${formStatus === 'success' ? 'bg-green-500' : 'bg-gray-900 hover:bg-green-600'}`}
                >
                  {formStatus === 'idle' && (
                    <>Envoyer le message <Send size={18} /></>
                  )}
                  {formStatus === 'sending' && "Envoi en cours..."}
                  {formStatus === 'success' && "Message envoyé !"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
