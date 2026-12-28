import { describe, expect, it } from "vitest";
import { ARCHETYPES } from "../src/data/archetypes";
import { BUSINESSES } from "../src/data/businesses";
import { similarBusinesses, suitedTypes } from "../src/related";

const business = (id: string) => BUSINESSES.find((b) => b.id === id)!;
const similarIds = (id: string) => similarBusinesses(business(id)).map((b) => b.id);
const typeIds = (id: string) => suitedTypes(business(id)).map((t) => t.archetype.id);

describe("similarBusinesses", () => {
  it("gives every business four distinct others", () => {
    for (const b of BUSINESSES) {
      const ids = similarIds(b.id);
      expect(new Set(ids).size, b.id).toBe(4);
      expect(ids, b.id).not.toContain(b.id);
    }
  });

  it("finds the obvious neighbors", () => {
    expect(similarIds("coffee-cart")).toContain("food-truck");
    expect(similarIds("freelance-writer")).toContain("copywriter");
    expect(similarIds("bookkeeper")).toContain("tax-preparer");
    expect(similarIds("general-contractor")).toContain("licensed-trade");
  });
});

describe("suitedTypes", () => {
  it("gives every business one to three explained types, best first", () => {
    for (const b of BUSINESSES) {
      const types = suitedTypes(b);
      expect(types.length, b.id).toBeGreaterThanOrEqual(1);
      expect(types.length, b.id).toBeLessThanOrEqual(3);
      for (const t of types) expect(t.shared.length, b.id).toBeGreaterThan(0);
      expect(types.map((t) => t.fit)).toEqual(types.map((t) => t.fit).sort((x, y) => y - x));
    }
  });

  it("matches intuition and skips weak fits", () => {
    expect(typeIds("recruiter")[0]).toBe("dealmaker");
    expect(typeIds("senior-companion")[0]).toBe("caretaker");
    expect(typeIds("bookkeeper")).not.toContain("creative");
  });

  it("links to every founder type from somewhere", () => {
    const linked = new Set(BUSINESSES.flatMap((b) => typeIds(b.id)));
    expect([...linked].sort()).toEqual(ARCHETYPES.map((a) => a.id).sort());
  });
});
