import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import UIPage from "./pages/UIPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/ui" replace />} />
          <Route path="/ui" element={<UIPage />} />
          <Route path="/scripting" element={<div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 pt-20 flex items-center justify-center"><h1 className="text-4xl text-white">Scripting Page - Coming Soon</h1></div>} />
          <Route path="/models" element={<div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 pt-20 flex items-center justify-center"><h1 className="text-4xl text-white">3D Models Page - Coming Soon</h1></div>} />
          <Route path="/builds" element={<div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 pt-20 flex items-center justify-center"><h1 className="text-4xl text-white">Builds Page - Coming Soon</h1></div>} />
          <Route path="/vfx" element={<div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 pt-20 flex items-center justify-center"><h1 className="text-4xl text-white">VFX Page - Coming Soon</h1></div>} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
