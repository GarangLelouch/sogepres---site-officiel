export interface Product {
  id: string;
  title: string;
  description: string;
  image: string;
  features: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
}

export interface AppContent {
  companyName: string;
  contact: {
    phone: string;
    email: string;
    address: string;
    whatsapp: string;
  };
  home: {
    heroTitle: string;
    heroSubtitle: string;
    statsYears: string;
    statsClients: string;
    statsZones: string;
  };
  about: {
    title: string;
    history: string;
    vision: string;
  };
}

export interface ContentContextType {
  content: AppContent;
  updateContent: (section: keyof AppContent, key: string, value: string) => void;
  isAdmin: boolean;
  toggleAdmin: () => void;
}
