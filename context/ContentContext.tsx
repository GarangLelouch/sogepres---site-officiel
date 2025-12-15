import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppContent, ContentContextType } from '../types';
import { INITIAL_CONTENT } from '../constants';

const ContentContext = createContext<ContentContextType | undefined>(undefined);

export const ContentProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [content, setContent] = useState<AppContent>(INITIAL_CONTENT);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);

  // Load from local storage on mount
  useEffect(() => {
    const savedContent = localStorage.getItem('sogepres_content');
    if (savedContent) {
      try {
        setContent(JSON.parse(savedContent));
      } catch (e) {
        console.error("Failed to parse saved content", e);
      }
    }
  }, []);

  const updateContent = (section: keyof AppContent, key: string, value: string) => {
    setContent(prev => {
      const sectionData = prev[section];
      
      // Ensure we are working with an object before spreading to avoid type errors
      // and runtime issues with string properties (like companyName)
      if (typeof sectionData === 'object' && sectionData !== null) {
        const newContent = {
          ...prev,
          [section]: {
            ...sectionData,
            [key]: value
          }
        };
        localStorage.setItem('sogepres_content', JSON.stringify(newContent));
        return newContent;
      }
      
      return prev;
    });
  };

  const toggleAdmin = () => setIsAdmin(prev => !prev);

  return (
    <ContentContext.Provider value={{ content, updateContent, isAdmin, toggleAdmin }}>
      {children}
    </ContentContext.Provider>
  );
};

export const useContent = () => {
  const context = useContext(ContentContext);
  if (!context) {
    throw new Error("useContent must be used within a ContentProvider");
  }
  return context;
};