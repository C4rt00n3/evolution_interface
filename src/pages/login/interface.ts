// Interface para as propriedades (props) do componente LoginPage
export default interface LoginPageProps {
  isDarkTheme: boolean; // Indica se o tema escuro está ativo
  toggleTheme: React.Dispatch<React.SetStateAction<boolean>>; // Função para alternar o tema
}
