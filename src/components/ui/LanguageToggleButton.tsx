// src/components/ui/LanguageToggleButton.tsx
import { type JSX } from "react";
import { IconButton } from "@mui/material";
import { type LanguageToggleButtonProps } from "../../types";
import { IoLanguage } from "react-icons/io5";

/**
 * Botão para alternar o idioma da aplicação (funcionalidade placeholder).
 *
 * @param {LanguageToggleButtonProps} props - Propriedades para o botão de idioma.
 * @returns {JSX.Element} O elemento JSX do botão de alternância de idioma.
 */
export const LanguageToggleButton = ({ onToggle }: LanguageToggleButtonProps): JSX.Element => {
  return (
    <IconButton
      onClick={onToggle}
      color="inherit"
      aria-label="Alternar idioma"
      size="small"
    >
      <IoLanguage />
    </IconButton>
  );
};