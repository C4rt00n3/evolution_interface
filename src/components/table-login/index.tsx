import { type JSX } from "react";
import { TextField, Button, Card, Stack, Box, Typography, useTheme } from "@mui/material";
import { useNavigate } from "react-router-dom";

const TableLogin = (): JSX.Element => {
  const theme = useTheme();
   const navigate = useNavigate();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);

    const baseUrl = formData.get("base_url");
    const apiKey = formData.get("api_key");

    if (baseUrl && apiKey) {
      localStorage.setItem("base_url", baseUrl.toString());
      localStorage.setItem("api_key", apiKey.toString());

      navigate("/dashboard"); // muda de tela
    }
  };

  return (
    <Box
      sx={{
        width: "100%",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        bgcolor: theme.palette.background.default,
        overflow: "none"
      }}
    >
      <Card
        variant="outlined"
        sx={{
          p: 6,
          maxWidth: 500,
          width: "100%",
          borderRadius: 3,
          boxShadow: 3,
          bgcolor: theme.palette.background.paper,
        }}
      >
        <form onSubmit={handleSubmit}>
          <Stack spacing={3}>
            <Typography
              variant="h4"
              sx={{ textAlign: "center", fontWeight: 600, color: theme.palette.primary.main }}
            >
              Evolution Manager
            </Typography>

            <TextField
              label="URL do Servidor"
              name="base_url"
              fullWidth
              variant="outlined"
            />

            <TextField
              label="Chave de API"
              name="api_key"
              type="password"
              fullWidth
              variant="outlined"
            />

            <Button type="submit" variant="contained" fullWidth>
              Entrar
            </Button>
          </Stack>
        </form>
      </Card>
    </Box>
  );
};

export default TableLogin;
