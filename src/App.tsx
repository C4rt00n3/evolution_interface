import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/login'
import "./app.sass"
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { useState } from 'react';
import DashboardPage from './pages/dashboard/inde';
import { Box } from '@mui/material';


function App() {
  const [isDarkTheme, toggleTheme] = useState(false)

  const theme = createTheme({
    palette: {
      mode: isDarkTheme ? "light" : 'dark', // ou "dark"
      background: {
        default: !isDarkTheme ? "#0d1b2a" : "#f0f4f8", // fundo da página
        paper: !isDarkTheme ? "#1b263b" : "#ffffff",   // fundo de cards, AppBar, etc
      },
      primary: {
        main: "#1976d2", // cor principal

      },
      secondary: {
        main: "#f50057", // cor secundária
      },
    },
    typography: {
      fontFamily: "Roboto, Arial, sans-serif",
    },
  });

  return (
    <Box sx={{
      width: "100vw",
      height: "100vh",
      background: theme.palette.background.default
    }}>
      <ThemeProvider theme={theme}>
        <BrowserRouter>
          <Routes>
            <Route path="/">
              <Route index element={<Login {...{ isDarkTheme, toggleTheme }} />} />
            </Route>
            <Route path="/dashboard">
              <Route index element={<DashboardPage {...{ isDarkTheme, toggleTheme }} />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </Box>
  )
}

export default App
