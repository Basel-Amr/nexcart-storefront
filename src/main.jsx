import { StrictMode } from "react";
import React from "react";
import ReactDOM from "react-dom/client";
import { ToastContainer } from "react-toastify";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import App from "./App.jsx";

import "./styles/index.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

/**
 * NexCart Application Bootstrap
 *
 * Responsibilities:
 * - Initialize React.
 * - Configure React Router.
 * - Apply the global theme provider.
 * - Configure global toast notifications.
 *
 * BrowserRouter basename automatically uses the
 * deployment base configured in vite.config.js.
 */

const basename = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider storageKey="nexcart-storefront-theme" defaultTheme="dark">
      <BrowserRouter basename={basename}>
        <App />

        <ToastContainer position="top-right" theme="colored" autoClose={3000} />
      </BrowserRouter>
    </ThemeProvider>
  </React.StrictMode>,
);
