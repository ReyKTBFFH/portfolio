import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource/red-hat-text/400.css";
import "@fontsource/red-hat-text/500.css";
import "@fontsource/red-hat-text/600.css";
import "@fontsource/red-hat-display/500.css";
import "@fontsource/red-hat-display/600.css";
import "@fontsource/red-hat-display/700.css";
import "@fontsource/red-hat-mono/400.css";
import "@fontsource/red-hat-mono/500.css";
import "./index.css";
import App from "./App";

// The OpenShift boot loader lives in index.html so it paints before JS loads.
// Keep it up for a short minimum so the logo animation can play, then mount the
// app (so the hero's entrance animation is visible) and fade the loader out.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const minBootMs = reduceMotion ? 0 : 1400;

setTimeout(() => {
  ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  const boot = document.getElementById("boot");
  boot?.classList.add("boot-done");
  setTimeout(() => boot?.remove(), 500);
}, Math.max(0, minBootMs - performance.now()));
