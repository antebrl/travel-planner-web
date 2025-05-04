import { HomePage } from "@/pages/home/HomePage";
import { Navigate, Route, Routes } from "react-router-dom";
import { TripsPage } from "./pages/trips/TripsPage";
import { TripDetailsPage } from "./pages/trips/TripDetailsPage";
import { DestinationsPage } from "./pages/destinations/DestinationsPage";
import { DestinationDetailsPage } from "./pages/destinations/DestinationDetailsPage";
import { NewTripPage } from "./pages/trips/NewTripPage";
import { NewDestinationPage } from "./pages/destinations/NewDestinationPage";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" replace />} index />
      <Route path="/home" element={<HomePage />} />
      <Route path="/trips" element={<TripsPage />} />
      <Route path="/trips/new" element={<NewTripPage />} />
      <Route path="/trips/:tripId" element={<TripDetailsPage />} />
      <Route path="/destinations" element={<DestinationsPage />} />
      <Route path="/destinations/new" element={<NewDestinationPage />} />
      <Route path="/destinations/:destinationId" element={<DestinationDetailsPage />} />
    </Routes>
  );
};