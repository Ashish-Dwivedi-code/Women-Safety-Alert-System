import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App.jsx";

import { BrowserRouter } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext.jsx";

import "leaflet/dist/leaflet.css";

import "leaflet/dist/leaflet.css";
import "./utils/leafletIcon";
import "./styles/global.css";

import { Toaster } from "react-hot-toast";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <BrowserRouter>
    <AuthProvider>
      <App />
        <Toaster/>
    </AuthProvider>
  </BrowserRouter>
);