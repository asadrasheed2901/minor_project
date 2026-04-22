import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Upload from "./pages/UploadPhoto";
import Results from "./pages/Results";
import "./styles.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true
      }}
    >
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/upload' element={<Upload/>} />
        <Route path='/results' element={<Results/>} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);