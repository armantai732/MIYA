
import React, { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext(null);

export const LanguageProvider = ({ children }) => {
  // Load saved language from localStorage
  const [lang, setLang] = useState(() => {
    const savedLang = localStorage.getItem("websiteLanguage");
    return savedLang === "hi" ? "hi" : "en";
  });

  // Save language whenever it changes
  useEffect(() => {
    localStorage.setItem("websiteLanguage", lang);
  }, [lang]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === "en" ? "hi" : "en"));
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
};
