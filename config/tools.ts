export const CATEGORIES = [
  "Electronics",
  "Power Systems",
  "Cable Sizing",
] as const;

export type ToolCategory = (typeof CATEGORIES)[number];

export type ToolDefinition = {
  slug: string;
  name: string;
  category: ToolCategory;
  description: string;
  icon: "zap" | "activity" | "cable" | "shield" | "shield-check" | "gauge" | "battery";
};

export const tools = [
  {
    slug: "amps-kw",
    name: "3-Phase Amps ↔ kW",
    category: "Power Systems",
    description:
      "Convert between line current and active power (kW) from line-to-line voltage and power factor on a balanced three-phase system.",
    icon: "zap",
  },
  {
    slug: "three-phase",
    name: "3-Phase Power & Current",
    category: "Power Systems",
    description:
      "Balanced three-phase active, reactive, and apparent power from line voltage, current, and power factor (IEC, 400 V default).",
    icon: "activity",
  },
  {
    slug: "voltage-drop",
    name: "AC Voltage Drop",
    category: "Cable Sizing",
    description:
      "Simplified IEC voltage drop for copper or aluminium conductors, with temperature, power factor, and optional reactance.",
    icon: "cable",
  },
  {
    slug: "cable-ccc-asnzs",
    name: "Cable CCC (AS/NZS 3008)",
    category: "Cable Sizing",
    description:
      "Fail-closed lookup of tabulated current-carrying capacity from a licensed AS/NZS 3008.1.1 dataset (AS/NZS 3000 selection obligation). Ships without ampacity numbers until licensed tables are loaded.",
    icon: "cable",
  },
  {
    slug: "adiabatic",
    name: "Adiabatic Short-Circuit CSA",
    category: "Cable Sizing",
    description:
      "Minimum conductor cross-section from the IEC 60364-4-43 / IEC 60949 adiabatic equation S = I√t / k for copper or aluminium cables under short circuit.",
    icon: "cable",
  },
  {
    slug: "protection-curves",
    name: "IDMT Protection Curves",
    category: "Power Systems",
    description:
      "Plot IEC 60255-151 time–current curves for several devices: Standard, Very, Extremely, and Long-time Inverse, plus independent (definite) time, with I> pickup, TMS, and optional I>>.",
    icon: "shield",
  },
  {
    slug: "protection-ct-alf",
    name: "Protection CT Sizing (ALF)",
    category: "Power Systems",
    description:
      "Check that a protection CT's accuracy limit factor (the 20 in 5P20) stays adequate once lead and relay burden are included, so it does not saturate at the fault level. Effective ALF must exceed the required ALF.",
    icon: "shield-check",
  },
  {
    slug: "metering-ct-burden",
    name: "Metering CT Burden",
    category: "Power Systems",
    description:
      "Check that the connected circuit burden of a metering CT sits within 25–100 % of its rated VA burden (BS EN 61869-2), so it stays within its guaranteed accuracy class.",
    icon: "gauge",
  },
  {
    slug: "battery-sizing",
    name: "DC Battery Sizing",
    category: "Power Systems",
    description:
      "Size a substation tripping battery from standing loads (amps or watts) plus a defined number of switchgear open, close, and spring-charge operations.",
    icon: "battery",
  },
  {
    slug: "lv-fault-current",
    name: "LV Transformer Fault Current",
    category: "Power Systems",
    description:
      "Prospective three-phase short-circuit current on the LV side of a transformer, at the terminals and a distance down a cable (infinite upstream bus).",
    icon: "zap",
  },
] as const satisfies readonly ToolDefinition[];

export type ToolSlug = (typeof tools)[number]["slug"];

export function getTool(slug: string): ToolDefinition | undefined {
  return tools.find((tool) => tool.slug === slug);
}

export function getToolsByCategory(): Record<ToolCategory, ToolDefinition[]> {
  return CATEGORIES.reduce(
    (acc, category) => {
      acc[category] = tools.filter((tool) => tool.category === category);
      return acc;
    },
    {} as Record<ToolCategory, ToolDefinition[]>,
  );
}

export function searchTools(query: string): ToolDefinition[] {
  const q = query.trim().toLowerCase();
  if (!q) return [...tools];
  return tools.filter((tool) => {
    const hay = `${tool.name} ${tool.slug} ${tool.category} ${tool.description}`.toLowerCase();
    return hay.includes(q);
  });
}
