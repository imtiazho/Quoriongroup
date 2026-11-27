import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { Toaster } from "react-hot-toast";
import "aos/dist/aos.css";
import App from "./App.jsx";
import "./index.css";
import { createAppQueryClient } from "./utils/queryClient.js";

const queryClient = createAppQueryClient();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <App />
        <Toaster position="top-right" />
      </QueryClientProvider>
    </HelmetProvider>
  </StrictMode>,
);
