import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <h1 className="text-red-500 text-3xl font-bold">Tailwind Working</h1>
    <App />
  </React.StrictMode>
);