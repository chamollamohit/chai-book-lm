import React from "react";
import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import NotebookPage from "./pages/NotebookPage";

function App() {
    return (
        <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/notebook" element={<NotebookPage />} />
        </Routes>
    );
}

export default App;
