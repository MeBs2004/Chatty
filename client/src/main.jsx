import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import { ThemeProvider } from "./context/ThemeContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { Toaster } from "react-hot-toast";
import { PrefsProvider } from "./context/PrefsContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <PrefsProvider>
        <AuthProvider>
          <BrowserRouter>
            <App />
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 3000,
                style: {
                  background: "rgba(2,6,23,0.9)",
                  color: "#e2e8f0",
                  border: "1px solid rgba(30,41,59,0.8)",
                  borderRadius: "14px",
                },
              }}
            />
          </BrowserRouter>
        </AuthProvider>
      </PrefsProvider>
    </ThemeProvider>
  </React.StrictMode>
);

