import "bootstrap/dist/css/bootstrap.min.css";
import { RouterProvider } from "react-router-dom";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { router } from "./router";

// Create the root element and render our app
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* RouterProvider wraps our entire app with routing functionality */}
    <RouterProvider router={router} />
  </StrictMode>
);
