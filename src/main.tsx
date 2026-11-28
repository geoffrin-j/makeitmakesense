import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "katex/dist/katex.min.css";
import "./styles.css";
import "./styles-paper.css";
import "./styles-bright.css";
import App from "./App";
import { applyLook, applyTheme } from "./lib/theme";

applyTheme();
applyLook();

// Ask the browser to keep saved progress, so it isn't cleared automatically when the
// device is low on space or the site hasn't been visited for a while.
navigator.storage?.persist?.().catch(() => {});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
