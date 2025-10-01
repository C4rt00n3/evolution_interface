// src/hooks/useThemeMode.ts
import { useState, useMemo, useCallback, type Dispatch, type SetStateAction } from 'react';
import { createTheme, type Theme } from '@mui/material/styles';
import { darkThemeOptions, lightThemeOptions } from '../theme';

interface ThemeModeHook {
  isDarkTheme: boolean;
  theme: Theme;
  toggleTheme: () => void;
  setIsDarkTheme: Dispatch<SetStateAction<boolean>>;
}

/**
 * Hook customizado para gerenciar o modo de tema (claro/escuro) da aplicação.
 * Retorna o tema atual do Material-UI, o estado do tema e uma função para alterná-lo.
 *
 * @returns {ThemeModeHook} Objeto contendo isDarkTheme, theme, toggleTheme e setIsDarkTheme.
 */
export const useThemeMode = (): ThemeModeHook => {
  const [isDarkTheme, setIsDarkTheme] = useState<boolean>(() => {
    // Tenta carregar o tema do localStorage ou define como false (light) por padrão
    const savedTheme = localStorage.getItem('isDarkTheme');
    return savedTheme ? JSON.parse(savedTheme) : false;
  });

  const theme = useMemo(() => {
    const options = isDarkTheme ? darkThemeOptions : lightThemeOptions;
    return createTheme(options);
  }, [isDarkTheme]);

  const toggleTheme = useCallback(() => {
    setIsDarkTheme(prev => {
      const newTheme = !prev;
      localStorage.setItem('isDarkTheme', JSON.stringify(newTheme)); // Salva no localStorage
      return newTheme;
    });
  }, []);

  return {
    isDarkTheme,
    theme,
    toggleTheme,
    setIsDarkTheme,
  };
};