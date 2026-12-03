import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import "./index.css";

// El HTML que llega del servidor viene prerenderizado en español (para Google y
// herramientas de SEO). En el navegador se renderiza de nuevo con createRoot en
// lugar de hidratar: así el idioma se detecta como siempre y las animaciones
// arrancan igual, sin errores de hidratación.
createRoot(document.getElementById("root")!).render(<App router={BrowserRouter} />);
