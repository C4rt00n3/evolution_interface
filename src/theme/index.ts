// src/theme/index.ts
import { createTheme, type ThemeOptions } from '@mui/material/styles';

// Você pode definir opções comuns aqui, se houver
const commonThemeOptions: ThemeOptions = {
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
  },
  components: {
    MuiButtonBase: {
      defaultProps: {
        disableRipple: true, // Desabilita o efeito ripple em botões, se desejar um look mais "flat"
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none', // Botões com texto normal, não UPPERCASE
        },
      },
    },
    // Adicione mais overrides de componentes conforme necessário para replicar o estilo do HTML original
  },
};

// src/theme/light.ts

export const lightThemeOptions: ThemeOptions = {
  palette: {
    mode: 'light',
    primary: {
      main: '#6200EE', // Exemplo de cor primária para o tema claro
    },
    secondary: {
      main: '#03DAC6', // Exemplo de cor secundária
    },
    background: {
      default: '#f5f5f5', // Cor de fundo padrão
      paper: '#ffffff', // Cor de fundo de componentes como Cards, AppBar
    },
    text: {
      primary: '#212121',
      secondary: '#757575',
      disabled: '#bdbdbd',
    },
    divider: '#e0e0e0',
    // Mapeamento de cores baseado nas classes Tailwind do HTML original
    // Você teria que ajustar essas cores para corresponder aos seus tokens de design
    // Ex: 'bg-destructive' -> palette.error.main
    // 'bg-secondary' -> palette.secondary.main
    // 'bg-background' -> palette.background.default
  },
  ...commonThemeOptions,
};

export const darkThemeOptions: ThemeOptions = {
  palette: {
    mode: 'dark',
    primary: {
      main: '#BB86FC', // Exemplo de cor primária para o tema escuro
    },
    secondary: {
      main: '#03DAC6',
    },
    background: {
      default: '#121212',
      paper: '#1e1e1e',
    },
    text: {
      primary: '#ffffff',
      secondary: '#b3b3b3',
      disabled: '#616161',
    },
    divider: '#303030',
  },
  ...commonThemeOptions,
};