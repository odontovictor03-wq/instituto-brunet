import { describe, expect, it } from "vitest";
import { site } from "@/content/site";
import paulo from "@/assets/profissional-1.webp";
import indiara from "@/assets/profissional-2.jpeg";
import joao from "@/assets/profissional-3.jpeg";
import giovanna from "@/assets/profissional-4.jpeg";
import milenna from "@/assets/profissional-5.jpeg";

describe("Professional photo identities", () => {
  it.each([
    ["Dr. Paulo Roberto Brunet", paulo],
    ["Dra. Indiara Brunet", indiara],
    ["Dr. João Guilherme Brunet", joao],
    ["Dra. Giovanna Brunet", giovanna],
    ["Dra. Milenna Brunet", milenna],
  ])("assigns the correct photo to %s", (name, photo) => {
    expect(site.equipe.find((person) => person.nome === name)?.foto).toBe(photo);
  });
});