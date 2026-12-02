import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import type { ReactNode } from "react";
import App from "./App";

// Usado solo en el build (scripts/prerender.mjs): genera el HTML estático en español.
export function render(url: string) {
  const Router = ({ children }: { children: ReactNode }) => <StaticRouter location={url}>{children}</StaticRouter>;
  return renderToString(<App router={Router} initialLanguage="es" />);
}
