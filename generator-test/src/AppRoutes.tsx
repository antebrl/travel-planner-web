import { HomePage } from "@/pages/home/HomePage";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import React from "react";

export const AppRoutes = () => {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Navigate to="/home" replace />
        }
        index
      />
      <Route
        path="/home"
        element={
          <HomePage />
        }
      />
    </Routes>
  );
};
