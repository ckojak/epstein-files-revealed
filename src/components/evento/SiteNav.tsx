import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function SiteNav() {
  return (
    <nav className="mx-auto mt-4 flex max-w-6xl flex-wrap gap-3 text-xs">
      <Button variant="ghost" size="sm" asChild><a href="#planos">Planos</a></Button>
      <Button variant="ghost" size="sm" asChild><a href="#divulgue">Divulgue sua empresa conosco</a></Button>
      <Button variant="ghost" size="sm" asChild><Link to="/influencers">Influencers</Link></Button>
      <Button variant="ghost" size="sm" asChild><Link to="/speakers">Palestrante</Link></Button>
      <Button variant="ghost" size="sm" asChild><Link to="/eventos">Eventos</Link></Button>
      <Button variant="ghost" size="sm" asChild><Link to="/cursos">Cursos e Mentorias</Link></Button>
    </nav>
  );
}