"use client";

import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export function ThemeProvider({ children }) {

  const [toggleDark, setToggleDark] = useState(true);

  useEffect(() => {
    setToggleDark(localStorage.getItem("nextJS-taskmate-dark") === "true");
  }, []);

  useEffect(() => {
    localStorage.setItem("nextJS-taskmate-dark", toggleDark);

    if(toggleDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [toggleDark])

  const toggleTheme = () => {
    setToggleDark(prev => !prev);
  }

  const value = {
    toggleDark,
    toggleTheme
  }

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext);
  return context;
}