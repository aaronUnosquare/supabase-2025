import "./index.css";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Router from "./Router";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <h1 className="text-center pt-4 text-3xl">React Supabase Auth & Context</h1>
    <Router />
  </StrictMode>
);
