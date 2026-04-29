import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { toast } from "react-toastify";


/* Global CSS */
import "./styles/css/theme/variables.css";
import "./styles/css/globals.css";
import "./styles/css/listClients.css";
import "./styles/css/dashboard.css";
import "./styles/css/utility.css";


const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

const root = ReactDOM.createRoot(rootElement);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

reportWebVitals();