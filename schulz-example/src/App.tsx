import { BrowserRouter as Router } from "react-router-dom";
import { AuthProvider } from "./providers/AuthProvider";
import { ColorMode, ColorModeProvider } from "./providers/ColorModeProvider";
import { AppRoutes } from "./AppRoutes";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

export const App = () => {
  const queryClient = new QueryClient();
  const [colorMode, setColorMode] = useLocalStorage<ColorMode>(
    "colorMode",
    "system"
  );
  const [accessToken, setAccessToken] = useLocalStorage<string | null>(
    "accessToken",
    null
  );
  return (
    <QueryClientProvider client={queryClient}>
    <Router>
      <ColorModeProvider colorMode={colorMode} setColorMode={setColorMode}>
        <AuthProvider accessToken={accessToken} setAccessToken={setAccessToken}>
          <AppRoutes />
        </AuthProvider>
      </ColorModeProvider>
    </Router>
    </QueryClientProvider>
  );
}

