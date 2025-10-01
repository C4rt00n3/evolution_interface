import { type JSX } from "react";
import { AppBar, Box, Button, Container, IconButton, Stack, TextField, Toolbar, Typography, useTheme } from "@mui/material";
// Ícones corrigidos: usando o conjunto padrão do Material UI (@mui/icons-material)
import { DarkMode, LightMode } from "@mui/icons-material";

// --- DEFINIÇÕES DE TIPOS (INCLUÍDO AQUI PARA O ARQUIVO ÚNICO) ---
interface DashBoardPageProps {
  isDarkTheme: boolean;
  toggleTheme: (isDark: boolean) => void;
}

// --- DEFINIÇÕES DE ALTURA ---
// A altura do rodapé (incluindo padding e bordas, se houver)
const FOOTER_HEIGHT_PX = 48; // Considerando py: 1 (8px * 2) + altura do texto + 1px borda. Ajuste conforme seu CSS real.

// A altura do AppBar.
const APPBAR_HEIGHT_PX = 64; // Altura padrão do AppBar em desktops para a Toolbar

/**
 * Componente de página para o Dashboard de Instâncias.
 * Gerencia o estado das instâncias e as funções de manipulação de dados
 * que são passadas para o componente InstancesDashboard (assumido).
 *
 * @returns {JSX.Element} O elemento JSX da página do Dashboard.
 */
const DashboardPage = ({ isDarkTheme, toggleTheme }: DashBoardPageProps): JSX.Element => {
  const theme = useTheme();
  // Define a cor primária do tema para ser usada em elementos de destaque (como os links e botões do Google)
  const primaryColor = isDarkTheme ? theme.palette.text.primary : theme.palette.text.secondary;

  return (
    <Container fixed maxWidth="lg" sx={{ height: "100%", display: 'flex', flexDirection: 'column' }}>
      {/* 1. AppBar Fixo (Cabeçalho) */}
      <AppBar
        sx={{
          bgcolor: theme.palette.background.paper, // Cor de fundo do cabeçalho
          boxShadow: theme.shadows[1], // Sombra sutil para destacar o cabeçalho
          zIndex: theme.zIndex.appBar, // Garante que o AppBar esteja acima de outros conteúdos
          height: `${APPBAR_HEIGHT_PX}px`, // Define a altura fixa do AppBar
          // Adiciona borda sutil no tema claro
          borderBottom: theme.palette.mode === 'light' ? `1px solid ${theme.palette.divider}` : 'none',
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between", minHeight: APPBAR_HEIGHT_PX }}>
          {/* Contêiner do logo */}
          <Box>
            <img
              className="app-logo"
              alt="Logo da Empresa"
              src={!isDarkTheme ? "https://mintlify.s3.us-west-1.amazonaws.com/atendai-eb1f2775/images/brand/cover-white.png" : "https://evolution-api.com/files/evo/evolution-logo.svg"}
              style={{ height: "28px", width: "auto", objectFit: "contain" }}
            />
          </Box>

          {/* Contêiner de ações (versão e alternador de tema) */}
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Button
              variant="text"
              // Usando a cor primária para o botão de versão
              sx={{
                textTransform: 'none',
                minWidth: 'auto',
                px: 1,
                color: primaryColor,
                '&:hover': {
                  bgcolor: theme.palette.action.hover,
                }
              }}
            >
              Version 1.15
            </Button>
            {/* Botão para alternar entre tema claro e escuro */}
            <IconButton
              // Usando a cor primária para o ícone de alternância de tema
              sx={{ color: primaryColor, marginInline: "10px" }}
              onClick={() => toggleTheme(!isDarkTheme)}
              aria-label={isDarkTheme ? "Ativar modo claro" : "Ativar modo escuro"}
            >
              {/* Uso dos ícones corrigidos */}
              {isDarkTheme ? <LightMode /> : <DarkMode />}
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>
      {/* 2. Conteúdo Principal (Body) */}
      <Box
        component="main"
        sx={{
          // ESSENCIAL: Adiciona padding superior para que o conteúdo não fique escondido sob o AppBar fixo.
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          paddingTop: `${APPBAR_HEIGHT_PX + theme.spacing(4)}px`, // Altura do AppBar + Espaçamento (32px)
          flexGrow: 1, // Permite que o conteúdo principal ocupe todo o espaço restante
          paddingBottom: theme.spacing(4), // Espaçamento inferior
        }}
      >
        <Stack spacing={4}>
          <Typography variant="h4" component="h1" color="text.primary">
            Instâncias
          </Typography>

          {/* Barra de Pesquisa e Botão de Ação */}
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
            {/* TextField de Busca */}
            <TextField
              id="search-instance"
              label="Buscar por nome ou ID da instância..."
              variant="outlined"
              size="small"
              // Define uma largura máxima e usa flexGrow para se adaptar
              sx={{ flexGrow: 1, maxWidth: { sm: '400px', xs: '100%' } }}
            />

            {/* Botão de Ação */}
            <Button variant="contained" color="primary" sx={{ height: '40px' }}>
              Nova Instância
            </Button>
          </Box>

          {/* Espaço reservado para o componente InstancesDashboard / Tabela */}
          <Box
            sx={{
              minHeight: '400px', // Alterado de height fixo para minHeight
              border: `1px dashed ${theme.palette.divider}`,
              borderRadius: theme.shape.borderRadius,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              mt: 4,
              p: 4,
              bgcolor: theme.palette.background.default
            }}
          >
            <Typography variant="body1" color="text.secondary">
              Placeholder para o componente InstancesDashboard ou Tabela de Instâncias
            </Typography>
          </Box>

        </Stack>
      </Box>

      {/* 3. Rodapé (Footer - Adicionado para ocupar o espaço do FOOTER_HEIGHT_PX) */}
      <Box
        component="footer"
        position={"fixed"}
        bottom={0}
        left={0}
        sx={{
          width: "100vw",
          height: `${FOOTER_HEIGHT_PX}px`,
          borderTop: theme.palette.mode === 'light' ? `1px solid ${theme.palette.divider}` : 'none',
          bgcolor: theme.palette.background.paper,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Typography variant="caption" color="text.secondary">
          © 2025 Sua Empresa. Todos os direitos reservados.
        </Typography>
      </Box>
    </Container>
  );
};

export default DashboardPage;
