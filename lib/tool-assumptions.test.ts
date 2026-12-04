import { describe, expect, it } from "vitest";
import { tools } from "@/config/tools";
import { getToolAssumptions, toolAssumptions } from "@/config/tool-assumptions";

const PLACEHOLDER = /TODO|TBD|placeholder|lorem ipsum|coming soon/i;

describe("toolAssumptions", () => {
  it("covers every registered tool with real, non-empty sections", () => {
    expect(Object.keys(toolAssumptions).sort()).toEqual(
      tools.map((tool) => tool.slug).sort(),
    );

    for (const tool of tools) {
      const assumptions = getToolAssumptions(tool.slug);
      expect(assumptions, tool.slug).toBeDefined();
      const sections = [
        assumptions!.assumes,
        assumptions!.notFor,
        assumptions!.standards,
        assumptions!.conventions,
        assumptions!.ranges,
      ];
      for (const items of sections) {
        expect(items.length, tool.slug).toBeGreaterThan(0);
        for (const item of items) {
          expect(item.trim().length, item).toBeGreaterThan(20);
          expect(item).not.toMatch(PLACEHOLDER);
        }
      }
    }
  });

  it("returns undefined for an unknown slug", () => {
    expect(getToolAssumptions("not-a-tool")).toBeUndefined();
  });

  it("documents cable CCC and the LV transformer fault-current model", () => {
    const ccc = getToolAssumptions("cable-ccc-asnzs");
    expect(ccc?.standards.join(" ")).toMatch(/AS\/NZS 3008/);
    expect(ccc?.assumes.join(" ")).toMatch(/fail closed|empty ratings|licensed/i);

    const fault = getToolAssumptions("lv-fault-current");
    const assumes = fault?.assumes.join(" ") ?? "";
    expect(assumes).toMatch(/infinite upstream bus/i);
    expect(assumes).toMatch(/X\/R/);
    expect(assumes).toMatch(/cable/i);
    expect(assumes).toMatch(/voltage factor c/i);
    expect(assumes).toMatch(/1000 kVA/);
    expect(fault?.notFor.join(" ")).toMatch(/IEC 60909/);
    expect(fault?.ranges.join(" ")).toMatch(/−50 °C and 250 °C/);
  });
});
