import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Users, Map, Calendar } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { EditableText } from '../components/EditableText';
import { PRODUCTS } from '../constants';
import { SmartImage } from '../components/SmartImage';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { TiltCard } from '../components/TiltCard';

export const Home: React.FC = () => {
  const { content } = useContent();

  // Helper to extract number from string (e.g. "15+ Years" -> 15)
  const extractNumber = (str: string) => {
    const match = str.match(/\d+/);
    return match ? parseInt(match[0], 10) : 0;
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center bg-gray-900 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/id/1062/1920/1080" 
            alt="Agriculture field" 
            className="w-full h-full object-cover opacity-50 animate-pulse-slow scale-105"
            style={{ animationDuration: '20s' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent"></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
        </div>

        <div className="container mx-auto px-4 z-10 text-center md:text-left pt-20">
          <div className="max-w-4xl mx-auto md:mx-0">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white text-xs font-bold px-3 py-1 rounded-full mb-6 tracking-wide uppercase backdrop-blur-md border border-white/20 animate-fade-in-up">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span>Leader Agro-Industriel</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
              <EditableText section="home" contentKey="heroTitle" value={content.home.heroTitle} />
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 leading-relaxed max-w-2xl drop-shadow-md animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
              <EditableText section="home" contentKey="heroSubtitle" value={content.home.heroSubtitle} multiline />
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
              <Link to="/products" className="bg-green-600 text-white px-8 py-4 rounded-lg font-bold hover:bg-green-500 transition-all flex items-center justify-center gap-2 shadow-lg shadow-green-900/50 hover:shadow-green-500/30 hover:-translate-y-1">
                Découvrir nos solutions <ArrowRight size={20} />
              </Link>
              <Link to="/contact" className="bg-white/10 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-lg font-bold hover:bg-white hover:text-gray-900 transition-all text-center hover:shadow-lg hover:-translate-y-1">
                Nous Contacter
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section with Counters */}
      <section className="py-12 relative -mt-20 z-20 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-white shadow-2xl rounded-2xl p-10 border border-gray-100">
          <div className="flex items-center gap-6 group hover:bg-green-50/50 p-4 rounded-xl transition-colors">
            <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
              <Calendar size={32} />
            </div>
            <div>
              <h3 className="text-4xl font-black text-gray-900">
                <AnimatedCounter end={extractNumber(content.home.statsYears)} suffix="+" />
              </h3>
              <p className="text-gray-500 font-medium mt-1">Années d'expérience</p>
            </div>
          </div>
          <div className="flex items-center gap-6 border-t md:border-t-0 md:border-l border-gray-100 pt-6 md:pt-0 md:pl-6 group hover:bg-amber-50/50 p-4 rounded-xl transition-colors">
            <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
              <Users size={32} />
            </div>
            <div>
              <h3 className="text-4xl font-black text-gray-900">
                <AnimatedCounter end={extractNumber(content.home.statsClients)} suffix="+" />
              </h3>
              <p className="text-gray-500 font-medium mt-1">Clients satisfaits</p>
            </div>
          </div>
          <div className="flex items-center gap-6 border-t md:border-t-0 md:border-l border-gray-100 pt-6 md:pt-0 md:pl-6 group hover:bg-blue-50/50 p-4 rounded-xl transition-colors">
            <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform">
              <Map size={32} />
            </div>
            <div>
               <h3 className="text-4xl font-black text-gray-900">
                <AnimatedCounter end={extractNumber(content.home.statsZones)} suffix=" Zones" />
              </h3>
              <p className="text-gray-500 font-medium mt-1">Couverture nationale</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-24 bg-gray-50 overflow-hidden">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2 relative group perspective-1000">
             <div className="absolute -inset-4 bg-gradient-to-r from-green-600 to-amber-500 rounded-3xl opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-700"></div>
             <SmartImage 
              src="./banner_vertical.jpg" 
              fallbackSrc="https://images.unsplash.com/photo-1614088685112-0a760b7163c8?auto=format&fit=crop&q=80&w=600&h=800"
              alt="SOGEPRES Cacao Banner" 
              className="relative rounded-2xl shadow-2xl w-full h-[600px] object-cover hover:rotate-1 transition-transform duration-500 ease-out"
            />
            <div className="absolute bottom-10 -right-10 bg-white p-6 rounded-xl shadow-xl hidden md:block max-w-xs animate-bounce-slow">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-xs font-bold text-gray-400 uppercase">Innovation</span>
              </div>
              <p className="text-gray-800 font-bold text-sm">
                "Nous utilisons des technologies de pointe pour garantir la pureté de notre poudre de cacao."
              </p>
            </div>
          </div>
          
          <div className="lg:w-1/2">
            <h4 className="text-green-600 font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-8 h-[2px] bg-green-600"></span> À Propos de SOGEPRES
            </h4>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-8 leading-tight">
              L'Agriculture de demain, <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-400">Durable & Rentable</span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-8 text-lg">
              Au-delà de la production, SOGEPRES est un écosystème complet. De la fourniture d'intrants de haute qualité à la transformation finale du cacao, nous maîtrisons toute la chaîne de valeur pour offrir le meilleur à nos partenaires.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              <div className="flex items-start gap-3 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <CheckCircle size={24} className="text-green-500 mt-1 shrink-0" />
                <div>
                  <h5 className="font-bold text-gray-900">Transformation Locale</h5>
                  <p className="text-xs text-gray-500">Poudre alcalisée premium</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <CheckCircle size={24} className="text-green-500 mt-1 shrink-0" />
                <div>
                   <h5 className="font-bold text-gray-900">Engrais Certifiés</h5>
                   <p className="text-xs text-gray-500">100% Organique</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <CheckCircle size={24} className="text-green-500 mt-1 shrink-0" />
                <div>
                   <h5 className="font-bold text-gray-900">Suivi Technique</h5>
                   <p className="text-xs text-gray-500">Accompagnement terrain</p>
                </div>
              </div>
            </div>
            <Link to="/about" className="inline-flex items-center gap-3 bg-gray-900 text-white px-8 py-4 rounded-full font-bold hover:bg-green-600 transition-colors shadow-lg">
              Notre vision complète <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Interactive Products Preview (3D Tilt) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Nos Pôles d'Excellence</h2>
            <p className="text-gray-500 max-w-2xl mx-auto text-lg">
              Explorez nos domaines d'expertise à travers nos produits phares.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:h-[500px]">
            {PRODUCTS.map((product) => (
              <TiltCard 
                key={product.id}
                title={product.title}
                description={product.description}
                image={product.image}
                link="/products"
              />
            ))}
          </div>
          
          <div className="text-center mt-16">
            <Link to="/products" className="inline-block border-2 border-gray-900 text-gray-900 px-10 py-3 rounded-full font-bold hover:bg-gray-900 hover:text-white transition-all">
              Voir tout le catalogue
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};