import { Route, Routes } from "react-router-dom";
import { TripsPage } from "@/pages/trips/TripsPage";
import { TripDetailsPage } from "@/pages/trips/TripDetailsPage";
import { DestinationsPage } from "@/pages/destinations/DestinationsPage";
import { DestinationDetailsPage } from "@/pages/destinations/DestinationDetailsPage";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<TripsPage />} />
      <Route path="/trips" element={<TripsPage />} />
      <Route path="/trips/:tripId" element={<TripDetailsPage />} />
      <Route path="/destinations" element={<DestinationsPage />} />
      <Route path="/destinations/:destinationId" element={<DestinationDetailsPage />} />
    </Routes>
  );
};