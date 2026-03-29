import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Features from "./pages/Features";
import FeatureDetail from "./pages/FeaturesDetail";
import Founder from "./pages/Founder";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/feature/:id" element={<FeatureDetail />} />
          
          {/* Legacy Redirects */}
          <Route path="/features/cctv-injury-alert" element={<Navigate to="/feature/cctv" replace />} />
          <Route path="/features/meal-scanner" element={<Navigate to="/feature/meal-scanner" replace />} />
          <Route path="/features/trainer-management" element={<Navigate to="/feature/trainer" replace />} />
          
          <Route path="/founder" element={<Founder />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
