// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import "./index.css";
// import App from "./App.jsx";
// import "react-toastify/dist/ReactToastify.css";
// // order
// // import "./index.css";

// import { ToastContainer } from "react-toastify";

// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <App />
//     <ToastContainer position="top-center" />
//   </StrictMode>
// );
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "leaflet/dist/leaflet.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
    <ToastContainer position="top-center" />
  </StrictMode>
);
