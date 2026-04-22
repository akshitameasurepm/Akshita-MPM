import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

// Import your existing CSS files unchanged
import "./styles/css/variables.css";  
import "./styles/css/theme/variables.css"
import "./styles/css/globals.css";
import "./styles/css/listClients.css";
import "./styles/css/addClientModal.css";
import "./styles/css/toaster.css";
import "./styles/css/listClients.css"



ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
    
  </React.StrictMode>
);
