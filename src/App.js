import React from "react";
import { Routes, Route } from "react-router-dom";
import ColisList from "./components/ColisList";
import StatsPage from "./pages/StatsPage";
import 'leaflet/dist/leaflet.css';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Routes>
        <Route path="/" element={<ColisList />} />
        <Route path="/stats" element={<StatsPage />} />
      </Routes>
    </div>
  );
}

export default App;
