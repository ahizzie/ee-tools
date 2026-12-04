import { describe, expect, it } from "vitest";
import { searchTools, tools } from "./tools";

describe("searchTools", () => {
  it("returns every tool when the query is empty or whitespace", () => {
    expect(searchTools("")).toEqual([...tools]);
    expect(searchTools("   ")).toEqual([...tools]);
  });

  it("matches name, slug, category, and description case-insensitively", () => {
    expect(searchTools("battery").map((tool) => tool.slug)).toEqual(["battery-sizing"]);
    expect(searchTools("VOLTAGE-DROP").map((tool) => tool.slug)).toEqual(["voltage-drop"]);
    expect(searchTools("cable sizing").map((tool) => tool.slug)).toEqual([
      "voltage-drop",
      "cable-ccc-asnzs",
      "adiabatic",
    ]);
    expect(searchTools("as/nzs 3008").map((tool) => tool.slug)).toEqual(["cable-ccc-asnzs"]);
    expect(searchTools("lv-fault-current").map((tool) => tool.slug)).toEqual(["lv-fault-current"]);
    expect(searchTools("transformer fault").map((tool) => tool.slug)).toEqual([
      "lv-fault-current",
    ]);
    expect(searchTools("accuracy limit factor").map((tool) => tool.slug)).toEqual([
      "protection-ct-alf",
    ]);
  });

  it("returns an empty list when nothing matches", () => {
    expect(searchTools("nec awg ampacity")).toEqual([]);
  });

  it("registers cable CCC and LV transformer fault current together", () => {
    const slugs = tools.map((tool) => tool.slug);
    expect(slugs).toContain("cable-ccc-asnzs");
    expect(slugs).toContain("lv-fault-current");
    expect(slugs.filter((slug) => slug === "cable-ccc-asnzs" || slug === "lv-fault-current")).toHaveLength(2);
  });
});
