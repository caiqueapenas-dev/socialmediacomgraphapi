import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// CORREÇÃO: O <React.StrictMode> foi removido para garantir a compatibilidade
// com a biblioteca react-beautiful-dnd.
ReactDOM.createRoot(document.getElementById("root")).render(<App />);
