// src/context/GlobalContext.jsx
import { createContext, useContext, useState } from "react";

const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
  const [language, setLanguage] = useState("hindi"); // default Hindi
  const [searchQuery, setSearchQuery] = useState("");

  // toggle language
  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "hindi" ? "english" : "hindi"));
  };

  return (
    <GlobalContext.Provider
      value={{ language, toggleLanguage, searchQuery, setSearchQuery }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

// easy hook
export const useGlobal = () => useContext(GlobalContext);
