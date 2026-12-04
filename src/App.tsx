import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import Noticias from "./pages/Noticias";
import SecretDashboard from "./pages/SecretDashboard";
import ThankYou from "./pages/ThankYou";
import Epstein from "./pages/Epstein";
import BancoMaster from "./pages/BancoMaster";
import NotFound from "./pages/NotFound";
import Termos from "./pages/Termos";
import AcessoConfirmado from "./pages/AcessoConfirmado";
import AnuncioEnviado from "./pages/AnuncioEnviado";
import Admin from "./pages/Admin";
import Influencers from "./pages/Influencers";
import Speakers from "./pages/Speakers";
import Eventos from "./pages/Eventos";
import Cursos from "./pages/Cursos";
import Empresas from "./pages/Empresas";
import Ingressos from "./pages/Ingressos";
import Divulgue from "./pages/Divulgue";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/ingressos" element={<Ingressos />} />
          <Route path="/divulgue" element={<Divulgue />} />
          <Route path="/noticias" element={<Noticias />} />
          <Route path="/influencers" element={<Influencers />} />
          <Route path="/influenciadores" element={<Navigate to="/influencers" replace />} />
          <Route path="/speakers" element={<Speakers />} />
          <Route path="/eventos" element={<Eventos />} />
          <Route path="/cursos" element={<Cursos />} />
          <Route path="/empresas" element={<Empresas />} />
          <Route path="/obrigado" element={<ThankYou />} />
          <Route path="/epstein" element={<Epstein />} />
          <Route path="/banco-master" element={<BancoMaster />} />
          <Route path="/dossie-secreto-brasil-liberado" element={<SecretDashboard />} />
          <Route path="/termos" element={<Termos />} />
          <Route path="/acesso-confirmado" element={<AcessoConfirmado />} />
          <Route path="/anuncio-enviado" element={<AnuncioEnviado />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;