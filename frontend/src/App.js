import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import UIPage from "./pages/UIPage";
import ScriptingPage from "./pages/ScriptingPage";
import ModelsPage from "./pages/ModelsPage";
import BuildsPage from "./pages/BuildsPage";
import VFXPage from "./pages/VFXPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/ui" replace />} />
          <Route path="/ui" element={<UIPage />} />
          <Route path="/scripting" element={<ScriptingPage />} />
          <Route path="/models" element={<ModelsPage />} />
          <Route path="/builds" element={<BuildsPage />} />
          <Route path="/vfx" element={<VFXPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
