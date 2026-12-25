import "@fluentui/react/dist/css/fabric.min.css";
import App from "./components/App";
import { createRoot } from "react-dom/client";
import { initializeIcons } from "@fluentui/react/lib/Icons";
import Config from "./Configs/Config";
/* global document, Office */

initializeIcons();

const title = "Coloriƨation";
const container = document.getElementById("container");

if (!container) {
  throw new Error("Le conteneur de l'application est introuvable.");
}

const root = createRoot(container);

const render = (isOfficeInitialized: boolean) => {
  const c = Config.LoadCurrentConfigObj();
  root.render(<App title={title} isOfficeInitialized={isOfficeInitialized} storedConf={c} />);
};

Office.onReady()
  .then(() => render(true))
  .catch((error) => {
    console.error(error);
    render(false);
  });
