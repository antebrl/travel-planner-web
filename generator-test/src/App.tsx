import { BrowserRouter as Router } from "react-router-dom";
import { ColorMode, ColorModeProvider } from "./providers/ColorModeProvider";
import { AppRoutes } from "./AppRoutes";
import { useLocalStorage } from "./hooks/useLocalStorage";
import {
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query'

const queryClient = new QueryClient()

function App() {
  const [colorMode, setColorMode] = useLocalStorage<ColorMode>(
    "colorMode",
    "system"
  );

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <ColorModeProvider colorMode={colorMode} setColorMode={setColorMode}>
          <AppRoutes />
        </ColorModeProvider>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
