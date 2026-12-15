
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import WorkloadAnalyzer from "./pages/WorkloadAnalyzer";
import PublicReport from "./pages/PublicReport";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/analyzer" element={<WorkloadAnalyzer />} />
        <Route path="/report/:publicId" element={<PublicReport />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
