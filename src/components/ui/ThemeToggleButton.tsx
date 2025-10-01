import { type JSX } from "react";
import { IconButton } from "@mui/material";
import { type ThemeToggleButtonProps } from "../../types";
import { MdDarkMode, MdLightMode } from "react-icons/md";


/**
 * Botão para alternar entre os temas claro e escuro.
 *
 * @param {ThemeToggleButtonProps} props - Propriedades para o botão de tema.
 * @returns {JSX.Element} O elemento JSX do botão de alternância de tema.
 */
export const ThemeToggleButton = ({ isDarkTheme, onToggle }: ThemeToggleButtonProps): JSX.Element => {
  return (
    <IconButton
      onClick={onToggle}
      color="inherit" // Usa a cor do texto/ícone do componente pai (AppBar)
      aria-label={isDarkTheme ? "Ativar modo claro" : "Ativar modo escuro"}
      size="small" // Adiciona size small para ficar mais compacto
    >
      {isDarkTheme ? <MdDarkMode /> : <MdLightMode />}
    </IconButton>
  );
};