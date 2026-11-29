import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { EVENTO_DURACAO, PAGAMENTO_LIBERADO, PLANOS, WHATSAPP_GROUP_URL } from "@/config/evento";
import { GrupoVipButton } from "@/components/evento/GrupoVipButton";
import { PALESTRANTES, PARCEIROS } from "@/config/palestrantes";

afterEach(cleanup);

describe("regras do evento", () => {
  it("mantém as durações dos palestrantes", () => expect(PALESTRANTES.map(p=>p.duracao)).toEqual(["60 min","45 min"]));
  it("usa os perfis informados dos parceiros", () => expect(PARCEIROS.map(p=>p.instagram)).toEqual(["centralnoticiaspr","tvoculta"]));
  it("abre os pagamentos do evento", () => expect(PAGAMENTO_LIBERADO).toBe(true));
  it("usa o link do canal do WhatsApp informado pela organização", () => expect(WHATSAPP_GROUP_URL).toBe("https://whatsapp.com/channel/0029Vb9LWoCHQbSCEiLpfb2Y"));
  it("define o Plano 1 em R$ 97,00", () => expect(PLANOS[0].valor).toBe(97));
  it("define o Plano 2 em R$ 180,00", () => expect(PLANOS[1].valor).toBe(180));
  it("define o Plano 3 em R$ 290,00", () => expect(PLANOS[2].valor).toBe(290));
  it("totaliza 2h15 com os tempos definidos", () => {
    expect(EVENTO_DURACAO).toEqual({ abertura: 10, palestra: 60, intervalo: 5, convidado: 45, encerramento: 15 });
    expect(Object.values(EVENTO_DURACAO).reduce((total, tempo) => total + tempo, 0)).toBe(135);
  });
  it("não permite entrada no grupo sem URL", () => {
    render(<GrupoVipButton url="" />);
    expect(screen.getByRole("button")).toBeDisabled();
  });
  it("direciona somente ao grupo informado em nova aba", () => {
    render(<GrupoVipButton url="https://chat.whatsapp.com/grupo-teste" />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "https://chat.whatsapp.com/grupo-teste");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener noreferrer");
  });
});
