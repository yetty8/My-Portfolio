// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import PortfolioPage from "./pages/PortfolioPage";
import Resume from "./pages/Resume";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/portfolio" element={<PortfolioPage />} />
        <Route path="/resume" element={<Resume />} />
      </Routes>
    </Router>
  );
}
