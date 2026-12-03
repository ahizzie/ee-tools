export type CableCccState = {
  material: string;
  insulation: string;
  arrangement: string;
  installation: string;
  section: string;
};

export const cableCccDefaults: CableCccState = {
  material: "copper",
  insulation: "X-90",
  arrangement: "multicore",
  installation: "unenclosed-air",
  section: "16",
};

export const cableCccCodec: ShareCodec<CableCccState> = createFlatCodec({
  defaults: cableCccDefaults,
  keys: {
    material: "mat",
    insulation: "ins",
    arrangement: "arr",
    installation: "inst",
    section: "a",
  },
  enums: {
    material: ["copper", "aluminium"],
    insulation: ["V-75", "V-90", "X-90"],
    arrangement: ["multicore", "single-core"],
    installation: [
      "unenclosed-air",
      "enclosed-air",
      "buried-direct",
      "underground-enclosure",
    ],
  },
});

export const cableCccExamples: ToolExample<CableCccState>[] = [
  {
    id: "cu-x90-16",
    label: "Cu X-90 · 16 mm² unenclosed",
    state: { ...cableCccDefaults },
  },
  {
    id: "al-v90-70-enclosed",
    label: "Al V-90 · 70 mm² enclosed",
    state: {
      material: "aluminium",
      insulation: "V-90",
      arrangement: "multicore",
      installation: "enclosed-air",
      section: "70",
    },
  },
];
