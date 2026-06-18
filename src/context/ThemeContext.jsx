import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [is3D, setIs3D] = useState(false);

  useEffect(() => {
    document.body.style.background = is3D ? '#00000a' : '#020617';
  }, [is3D]);

  return (
    <ThemeContext.Provider value={{ is3D, setIs3D, toggle: () => setIs3D(p => !p) }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
