import React, { createContext, useState } from 'react';
import { theme } from '../theme';

export const ThemeContext = createContext();

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(true);
  const [neonGlow, setNeonGlow] = useState(true);

  const toggleDark = () => setDark((d) => !d);
  const toggleGlow = () => setNeonGlow((g) => !g);

  return (
    <ThemeContext.Provider value={{ dark, neonGlow, toggleDark, toggleGlow, theme }}>
      {children}
    </ThemeContext.Provider>
  );
}
