// src/components/layout/AppFooter.tsx
import { type JSX } from "react";
import { Box, Typography, Link, useTheme } from "@mui/material";
import { type AppFooterProps } from "../../types";

/**
 * Componente de rodapé (Footer) da aplicação.
 * Exibe informações do cliente, versão e links úteis.
 *
 * @param {AppFooterProps} props - Propriedades do rodapé.
 * @returns {JSX.Element} O elemento JSX do rodapé da aplicação.
 */
export const AppFooter = ({ clientName, appVersion }: AppFooterProps): JSX.Element => {
  const theme = useTheme();

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: theme.palette.background.paper, // Usa a cor de fundo definida no tema
        borderTop: `1px solid ${theme.palette.divider}`, // Borda superior sutil
        py: 2, // Padding vertical
        px: 3, // Padding horizontal
        display: "flex",
        flexDirection: { xs: "column", sm: "row" }, // Coluna em mobile, linha em desktop
        alignItems: "center",
        justifyContent: "space-between",
        gap: { xs: 1, sm: 2 }, // Espaçamento entre os itens
      }}
    >
      {/* Informações do Cliente e Versão */}
      <Box sx={{ display: 'flex', alignItems: 'center', '& > span:not(:first-of-type)': { pl: 1.5, borderLeft: `1px solid ${theme.palette.divider}` } }}>
        <Typography variant="caption" color="text.secondary">
          Nome do Cliente: <Typography component="strong" variant="caption" sx={{ fontWeight: 'bold' }}>{clientName}</Typography>
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ ml: 1.5 }}> {/* ml para compensar a borda left */}
          Versão: <Typography component="strong" variant="caption" sx={{ fontWeight: 'bold' }}>{appVersion}</Typography>
        </Typography>
      </Box>

      {/* Links Úteis */}
      <Box sx={{ display: 'flex', gap: 1 }}>
        <Link href="https://evolution-api.com/discord" target="_blank" rel="noopener noreferrer" variant="caption" color="primary">Discord</Link>
        <Link href="https://evolution-api.com/postman" target="_blank" rel="noopener noreferrer" variant="caption" color="primary">Postman</Link>
        <Link href="https://github.com/EvolutionAPI/evolution-api" target="_blank" rel="noopener noreferrer" variant="caption" color="primary">GitHub</Link>
        <Link href="https://doc.evolution-api.com" target="_blank" rel="noopener noreferrer" variant="caption" color="primary">Docs</Link>
      </Box>
    </Box>
  );
};