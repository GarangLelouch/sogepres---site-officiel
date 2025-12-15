import { AppContent, Product, Testimonial } from './types';

export const INITIAL_CONTENT: AppContent = {
  companyName: "SOGEPRES",
  contact: {
    phone: "+225 09 51 51 75 / 88 79 73 06",
    email: "contact@sogepres.ci",
    address: "Abidjan, Côte d'Ivoire",
    whatsapp: "22509515175"
  },
  home: {
    heroTitle: "L'Excellence du Cacao & de l'Agriculture",
    heroSubtitle: "De la production d'engrais organiques à la transformation du cacao, SOGEPRES s'engage pour la qualité et la durabilité.",
    statsYears: "15+ Années d'expérience",
    statsClients: "500+ Clients satisfaits",
    statsZones: "10+ Zones couvertes"
  },
  about: {
    title: "Notre Histoire & Engagement",
    history: "Fondée avec la conviction que l'agriculture est le pilier du développement, SOGEPRES s'est imposée comme un leader dans la production d'intrants agricoles et la transformation du cacao.",
    vision: "Devenir le partenaire privilégié des agriculteurs africains en offrant des solutions durables, innovantes et accessibles."
  }
};

export const PRODUCTS: Product[] = [
  {
    id: 'p_cocoa',
    title: "Poudre de Cacao Alcalisée",
    description: "Poudre de cacao de qualité supérieure, produite localement par SOGEPRES CACAO. Idéale pour l'industrie agroalimentaire et la consommation directe. Disponible en pots et en sacs.",
    image: "./cocoa_jars.jpg", // Local file
    features: ["100% Cacao", "Processus Alcalisé", "Qualité Premium"]
  },
  {
    id: 'p1',
    title: "Engrais Organiques",
    description: "Des fertilisants 100% naturels pour enrichir vos sols sans produits chimiques nocifs.",
    image: "https://picsum.photos/id/292/800/600",
    features: ["Riche en azote", "100% Biodégradable", "Action longue durée"]
  },
  {
    id: 'p2',
    title: "Exploitation Agricole",
    description: "Gestion moderne et technique de grandes plantations pour un rendement optimal.",
    image: "https://picsum.photos/id/159/800/600",
    features: ["Gestion technique", "Suivi agronomique", "Récolte optimisée"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: "Kouamé N.",
    role: "Producteur de Cacao",
    text: "Depuis que j'utilise les engrais SOGEPRES, ma production a augmenté de 30% tout en préservant mes sols."
  },
  {
    id: 't2',
    name: "Coopérative Espoir",
    role: "Partenaire",
    text: "Un partenaire fiable, toujours à l'écoute et proposant des produits de qualité constante."
  }
];