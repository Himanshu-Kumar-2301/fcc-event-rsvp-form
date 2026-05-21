import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import EventRSVPForm from "./components/EventRSVPForm";
import "./styles.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <EventRSVPForm />
  </StrictMode>,
);
