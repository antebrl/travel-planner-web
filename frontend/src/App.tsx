import { BrowserRouter as Router } from "react-router-dom";
import { AppRoutes } from "./AppRoutes";
import { ColorMode, ColorModeProvider } from "./providers/ColorModeProvider";
import { useLocalStorage } from "./hooks/useLocalStorage";

function App() {
  const [colorMode, setColorMode] = useLocalStorage<ColorMode>(
    "colorMode",
    "system"
  );

  return (
    <Router>
      <ColorModeProvider colorMode={colorMode} setColorMode={setColorMode}>
        <AppRoutes />
      </ColorModeProvider>
    </Router>
  );
}

export default App;