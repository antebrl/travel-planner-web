import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { TripProvider } from "@/context/trip-context";
import Layout from "@/layout/layout";
import router from "@/router";
import { RouterProvider } from "react-router-dom";

function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <TripProvider>
        <RouterProvider router={router} />
        <Toaster />
      </TripProvider>
    </ThemeProvider>
  );
}

export default App;