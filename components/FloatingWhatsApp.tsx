import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useContent } from '../context/ContentContext';

export const FloatingWhatsApp: React.FC = () => {
  const { content } = useContent();

  return (
    <a
      href={`https://wa.me/${content.contact.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 bg-green-500 text-white p-4 rounded-full shadow-xl hover:bg-green-600 transition-all hover:scale-110 z-50 flex items-center justify-center animate-bounce-slow"
      aria-label="Contactez-nous sur WhatsApp"
    >
      <MessageCircle size={28} fill="white" />
    </a>
  );
};
