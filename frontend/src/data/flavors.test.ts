// Tests de cohérence des données des boissons. Lancer avec : npm test
import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { flavors } from "./flavors";

const HEX = /^#[0-9A-Fa-f]{6}$/; // couleur au format #RRGGBB

describe("flavors", () => {
  it("contient 6 boissons aux identifiants uniques", () => {
    expect(flavors).toHaveLength(6);
    const ids = flavors.map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(flavors)("$id : textes remplis dans les deux langues", (flavor) => {
    for (const text of [flavor.name, flavor.tagline]) {
      expect(text.fr.trim()).not.toBe("");
      expect(text.en.trim()).not.toBe("");
    }
  });

  it.each(flavors)("$id : la photo existe dans public/", (flavor) => {
    // « /images/… » sur le site = « public/images/… » sur le disque
    expect(existsSync(`public${flavor.image}`)).toBe(true);
  });

  it.each(flavors)("$id : couleur d'accent valide", (flavor) => {
    expect(flavor.accent).toMatch(HEX);
  });

});

describe("lien avec le menu", () => {
  it("chaque boisson pointe vers un produit du menu (slug au bon format)", () => {
    for (const flavor of flavors) expect(flavor.productSlug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });
});
