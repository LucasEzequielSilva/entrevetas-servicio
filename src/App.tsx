import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route } from "react-router-dom";
import type { ReactNode } from "react";
import type { Language } from "./i18n/translations";
import { LanguageProvider } from "./i18n/LanguageContext";
import Index from "./pages/Index";
import BrandGuide from "./pages/BrandGuide";
import AvisoLegal from "./pages/AvisoLegal";
import PoliticaPrivacidad from "./pages/PoliticaPrivacidad";
import PoliticaCookies from "./pages/PoliticaCookies";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// El router lo pone cada entrada: BrowserRouter en el cliente, StaticRouter en el prerender.
const App = ({ router: Router, initialLanguage }: { router: (p: { children: ReactNode }) => JSX.Element; initialLanguage?: Language }) => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider initialLanguage={initialLanguage}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <Router>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/brand" element={<BrandGuide />} />
            <Route path="/aviso-legal" element={<AvisoLegal />} />
            <Route path="/politica-de-privacidad" element={<PoliticaPrivacidad />} />
            <Route path="/politica-de-cookies" element={<PoliticaCookies />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Router>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
