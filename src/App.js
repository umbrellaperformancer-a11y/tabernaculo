import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingChurchPage from "./pages/LandingChurchPage";
import PrayerRequestsList from "./components/church/PrayerRequestsList";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingChurchPage />} />
        <Route path="/adminresposta" element={<PrayerRequestsList />} />
      </Routes>
    </BrowserRouter>
  );
}