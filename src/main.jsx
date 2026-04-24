import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import Teste from "./components/Teste.jsx";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />

    {/* <Teste /> */}
  </StrictMode>,
);
