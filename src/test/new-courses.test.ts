import { describe, expect, it } from "vitest";
import { CURSOS, totalAulas } from "@/data/cursos";
import { AD_CONTACT_URL, NEWS_PRICE } from "@/config/site";

describe("Novos cursos profissionais", () => {
  it.each([
    ["energia-solar", "Energia Solar", 24, 5, 17],
    ["eletricista", "Eletricista", 32, 6, 21],
    ["nr-10", "NR-10", 40, 6, 25],
    ["ar-condicionado", "Ar-Condicionado", 28, 5, 20],
  ])("mantém estrutura própria para %s", (slug, titulo, horas, modulos, aulas) => {
    const curso = CURSOS.find((item) => item.slug === slug);
    expect(curso).toBeDefined();
    if (!curso) throw new Error(`Curso ausente: ${slug}`);
    expect(curso.titulo).toBe(titulo);
    expect(curso.cargaHoraria).toBe(horas);
    expect(curso.modulos).toHaveLength(modulos);
    expect(totalAulas(curso)).toBe(aulas);
  });

  it("usa o WhatsApp solicitado para consultas", () => {
    expect(new URL(AD_CONTACT_URL).pathname).toBe("/5521979934676");
  });

  it("preserva o preço do acesso às notícias em R$ 5", () => {
    expect(NEWS_PRICE).toBe(5);
  });
});