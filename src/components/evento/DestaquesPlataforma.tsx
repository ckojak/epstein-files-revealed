import { useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Building2, GraduationCap, Mic2, Newspaper, Ticket, Users } from "lucide-react";
import { Button } from "@/components/ui/button";

type Destino = { rotulo: string; href: string };

const CHIPS: Destino[] = [
  { rotulo: "Notícias", href: "/noticias" },
  { rotulo: "Empresas", href: "/empresas" },
  { rotulo: "Influenciadores", href: "/influencers" },
  { rotulo: "Palestrantes", href: "/speakers" },
  { rotulo: "Mentores", href: "/cursos" },
  { rotulo: "Cursos", href: "/cursos" },
  { rotulo: "Eventos", href: "/eventos" },
  { rotulo: "Planos", href: "#modulos" },
  { rotulo: "Publicidade", href: "#divulgue" },
];

const CARDS: (Destino & { descricao: string; icone: ReactNode; imagem?: string })[] = [
  { rotulo: "Empresas em destaque", href: "/empresas", descricao: "Marcas e serviços anunciados, em foto ou vídeo.", icone: <Building2 className="h-10 w-10" aria-hidden="true" />, imagem: "/destaques/empresas.jpg" },
  { rotulo: "Influenciadores", href: "/influencers", descricao: "Talentos disponíveis para campanhas.", icone: <Users className="h-10 w-10" aria-hidden="true" />, imagem: "/destaques/influenciadores.jpg" },
  { rotulo: "Palestrantes", href: "/speakers", descricao: "Profissionais para eventos.", icone: <Mic2 className="h-10 w-10" aria-hidden="true" />, imagem: "/destaques/palestrantes.jpg" },
  { rotulo: "Últimas notícias", href: "/noticias", descricao: "Notícias exclusivas em tempo real: Banco Master, caso Epstein e mais.", icone: <Newspaper className="h-10 w-10" aria-hidden="true" />, imagem: "/destaques/noticias.jpg" },
  { rotulo: "Cursos e Mentorias", href: "/cursos", descricao: "Cursos práticos e mentoria para o próximo passo.", icone: <Gradu