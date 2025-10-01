// src/components/ui/LogoutMUIButton.tsx
import { type JSX } from "react";
import { IconButton } from "@mui/material";
import { type LogoutButtonProps } from "../../types";
import { RiLogoutBoxRFill } from "react-icons/ri";

/**
 * Botão de logout.
 *
 * @param {LogoutButtonProps} props - Propriedades para o botão de logout.
 * @returns {JSX.Element} O elemento JSX do botão de logout.
 */
export const LogoutMUIButton = ({ onLogout }: LogoutButtonProps): JSX.Element => {
  return (
    <IconButton
      onClick={onLogout}
      color="error" // Usa a cor de erro do tema do MUI
      aria-label="Sair da conta"
      size="small"
    >
      <RiLogoutBoxRFill />
    </IconButton>
  );
};