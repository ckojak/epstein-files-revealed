import { describe, expect, it } from "vitest";
import { MODULOS } from "@/config/modulos";

describe("disponibilidade dos ingressos na PremierPass", () => {
  it.each(["01", "02", "03"])("mantém o módulo %s sem link até o cadastro do evento", (numero) => {
    const modulo = MODULOS.find((item) => item.numero === numero);
    expect(modulo?.premierPassUrl).toBe("");
  });
});