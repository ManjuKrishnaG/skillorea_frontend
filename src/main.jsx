import React from "react";
import ReactDOM from "react-dom/client"; // Ensure this is the correct import
import { BrowserRouter } from "react-router-dom";
import App from "./App";


ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);
