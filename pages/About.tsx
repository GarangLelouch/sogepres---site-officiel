import React from 'react';
import { useContent } from '../context/ContentContext';
import { EditableText } from '../components/EditableText';
import { Award, Target, Heart } from 'lucide-react';

export const About: React.FC = () => {
  const { content } = useContent();

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="bg-green-900 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold text-white mb-4">À Propos de Nous</h1>
          <p className="text-green-100 max-w-2xl mx-auto text-lg">
            Découvrez l'histoire, la mission et les valeurs qui animent SOGEPRES au quotidien.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-20">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              <EditableText section="about" contentKey="title" value={content.about.title} />
            </h2>
            <div className="prose prose-lg text-gray-600">
              <p className="mb-6">
                <EditableText section="about" contentKey="history" value={content.about.history} multiline />
              </p>
              <div className="border-l-4 border-green-500 pl-6 italic text-gray-700 bg-gray-50 py-4 pr-4 rounded-r-lg">
                 "<EditableText section="about" contentKey="vision" value={content.about.vision} multiline />"
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img src="https://picsum.photos/id/292/400/500" className="rounded-2xl shadow-lg mt-12 w-full h-full object-cover" alt="Workers" />
            <img src="https://picsum.photos/id/766/400/500" className="rounded-2xl shadow-lg w-full h-full object-cover" alt="Fields" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-16">Nos Valeurs Fondamentales</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Qualité Supérieure</h3>
              <p className="text-gray-500">Nous ne faisons aucun compromis sur la qualité de nos engrais et de nos services.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Durabilité</h3>
              <p className="text-gray-500">Protéger la terre pour les générations futures est au cœur de toutes nos actions.</p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow text-center">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <Target size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">Innovation</h3>
              <p className="text-gray-500">Nous cherchons constamment de nouvelles méthodes pour améliorer les rendements agricoles.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
