import { expect, it } from "vitest";
import { SPONSORS } from "@/config/sponsors";

it("mantém somente os três patrocinadores informados", () => {
  expect(SPONSORS.map((sponsor) => sponsor.nome)).toEqual([
    "TV Oculta",
    "Premier Pass",
    "Kojak Soluções",
  ]);
});