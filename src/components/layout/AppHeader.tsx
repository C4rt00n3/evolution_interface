// src/components/layout/AppHeader.tsx
import { type JSX } from "react";
import { AppBar, Toolbar, Box, Button, useTheme } from "@mui/material";
import { type AppHeaderProps } from "../../types";
import { LanguageToggleButton } from "../ui/LanguageToggleButton";
import { LogoutMUIButton } from "../ui/LogoutMUIButton";
import { ThemeToggleButton } from "../ui/ThemeToggleButton";
import { useThemeMode } from "../../hooks/useThemeMode";

/**
 * Componente de cabeçalho (Header) da aplicação.
 * Contém o logo, botões para alternar idioma, tema e logout.
 *
 * @param {AppHeaderProps} props - Propriedades do cabeçalho.
 * @returns {JSX.Element} O elemento JSX do cabeçalho da aplicação.
 */
export const AppHeader = ({ onToggleLanguage, onLogout }: AppHeaderProps): JSX.Element => {
  const theme = useTheme(); // Para acessar o tema atual do MUI
  const { isDarkTheme, toggleTheme } = useThemeMode(); // Pega o estado e a função de toggle do hook

  return (
    <AppBar
      position="static" // Ou 'fixed' se preferir, ajustando o padding no AppLayout
      sx={{
        bgcolor: theme.palette.background.paper, // Usa a cor de fundo definida no tema
        boxShadow: theme.shadows[1], // Sombra sutil
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", minHeight: { xs: 56, sm: 64 } }}> {/* Altura padrão da Toolbar */}
        {/* Logo da Aplicação */}
        <Box component="a" href="/manager" sx={{ display: 'flex', alignItems: 'center', height: 32 }}>
          <img
            src="https://evolution-api.com/files/evo/evolution-logo-white.svg" // Assumindo que o logo branco é para qualquer tema
            alt="Evolution API Logo"
            style={{ height: "100%", width: "auto", objectFit: "contain" }}
          />
        </Box>

        {/* Botões de Ação do Cabeçalho */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <LanguageToggleButton onToggle={onToggleLanguage} />
          <ThemeToggleButton isDarkTheme={isDarkTheme} onToggle={toggleTheme} />
          <LogoutMUIButton onLogout={onLogout} />
        </Box>
      </Toolbar>
    </AppBar>
  );
};