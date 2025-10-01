import { type JSX } from "react";
// Componente de UI para o formulário/tabela de login
import LoginForm from "../../components/table-login";
// Componentes do Material-UI para a interface
import {
  AppBar,
  IconButton,
  Toolbar,
  Box,
  Typography,
  useTheme,
  Button,
} from "@mui/material";
// Ícones do modo escuro/claro
import { MdDarkMode, MdLightMode } from "react-icons/md";

// Importa estilos específicos do componente (SASS)
import "./style.sass";
import type LoginPageProps from "./interface"; // Presumindo que você tem um arquivo interface.ts
import { DarkMode, LightMode } from "@mui/icons-material";

// --- DEFINIÇÕES DE ALTURA ---
// A altura do rodapé (incluindo padding e bordas, se houver)
const FOOTER_HEIGHT_PX = 48; // Considerando py: 1 (8px * 2) + altura do texto + 1px borda. Ajuste conforme seu CSS real.

// A altura do AppBar pode variar. Material-UI tem mixins para isso.
// Em desktop, Toolbars geralmente têm 64px. Em mobile, 56px ou 48px.
// Vamos usar um valor fixo para simplificar, mas o ideal seria usar o mixin do tema.
const APPBAR_HEIGHT_PX = 64; // Altura padrão do AppBar em desktops para a Toolbar


/**
 * Componente LoginPage: Representa a página de login da aplicação.
 * Inclui um cabeçalho fixo, um formulário de login centralizado e um rodapé fixo.
 * O conteúdo principal é dimensionado para preencher o espaço exato entre o cabeçalho e o rodapé.
 * Permite alternar entre os temas claro e escuro.
 *
 * @param {LoginPageProps} props - Propriedades passadas para o componente.
 * @returns {JSX.Element} O elemento JSX que renderiza a página de login.
 */
const LoginPage = ({ isDarkTheme, toggleTheme }: LoginPageProps): JSX.Element => {
  // Acessa o objeto de tema do Material-UI para aplicar estilos consistentes
  const theme = useTheme();
  // Define a cor primária do tema para ser usada em elementos de destaque (como os links e botões do Google)
  const primaryColor = isDarkTheme ? theme.palette.text.primary : theme.palette.text.secondary;
  return (
    // Contêiner principal da página, ocupando 100% da largura e altura da viewport.
    // Usamos 'position: relative' para que o 'main' possa ser posicionado absolutamente em relação a ele,
    // garantindo que o overflow ocorra apenas dentro do 'main' se necessário.
    <Box
      sx={{
        width: "100vw",
        height: "100vh",
        bgcolor: theme.palette.background.default, // Cor de fundo principal do tema
        position: "relative", // Importante para posicionamento absoluto dos filhos
        overflow: "hidden", // Evita scroll na página principal
      }}
    >
      {/* Cabeçalho da aplicação (AppBar) */}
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

      {/* Contêiner do conteúdo principal, que hospeda o formulário de login.
          Este Box é posicionado absolutamente para ocupar o espaço exato entre o AppBar e o Footer. */}
      <Box
        component="main" // Renderiza como um elemento HTML <main> para semântica
        sx={{
          position: "absolute", // Posicionamento absoluto em relação ao Box pai
          top: `${APPBAR_HEIGHT_PX}px`, // Começa abaixo do AppBar
          bottom: `${FOOTER_HEIGHT_PX}px`, // Termina acima do Footer
          left: 0,
          right: 0,
          display: "flex",
          alignItems: "center", // Centraliza verticalmente o LoginForm
          justifyContent: "center", // Centraliza horizontalmente o LoginForm
          p: 2, // Adiciona um padding interno para o conteúdo
          overflow: "none", // Permite scroll APENAS dentro desta Box se o conteúdo interno exceder
        }}
      >
        <LoginForm /> {/* Renderiza o componente do formulário de login */}
      </Box>

      {/* Rodapé da aplicação (FIXO na parte inferior da tela) */}
      <Box
        component="footer"
        sx={{
          position: "fixed", // Permanece fixo na parte inferior da viewport
          bottom: 0,
          left: 0,
          width: "100%",
          height: `${FOOTER_HEIGHT_PX}px`, // Altura fixa do rodapé
          bgcolor: theme.palette.background.paper,
          borderTop: `1px solid ${theme.palette.divider}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: theme.zIndex.drawer + 1, // Garante que o footer esteja acima da maioria dos outros conteúdos
        }}
      >
        <Typography variant="caption" color={theme.palette.text.secondary}>
          © {new Date().getFullYear()} Minha Empresa — Todos os direitos reservados
        </Typography>
      </Box>
    </Box>
  );
};

export default LoginPage;