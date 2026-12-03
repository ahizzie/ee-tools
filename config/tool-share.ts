import type { ToolSlug } from "@/config/tools";
import {
  createCompositeCodec,
  createFlatCodec,
  type ShareCodec,
} from "@/lib/share-url";
import {
  currentUnits,
  lengthUnits,
  powerUnits,
  resistanceUnits,
  timeUnits,
  voltageUnits,
  apparentPowerUnits,
} from "@/lib/units";

const voltageUnitValues = voltageUnits.map((unit) => unit.value);
const currentUnitValues = currentUnits.map((unit) => unit.value);
const powerUnitValues = powerUnits.map((unit) => unit.value);
const apparentPowerUnitValues = apparentPowerUnits.map((unit) => unit.value);
const lengthUnitValues = lengthUnits.map((unit) => unit.value);
const resistanceUnitValues = resistanceUnits.map((unit) => unit.value);
const timeUnitValues = timeUnits.map((unit) => unit.value);

export type ToolExample<T> = {
  id: string;
  label: string;
  state: T;
};

export type AmpsKwState = {
  mode: string;
  voltage: string;
  voltageUnit: string;
  current: string;
  currentUnit: string;
  powerKw: string;
  pf: string;
};

export const ampsKwDefaults: AmpsKwState = {
  mode: "amps-to-kw",
  voltage: "400",
  voltageUnit: "V",
  current: "10",
  currentUnit: "A",
  powerKw: "5.543",
  pf: "0.8",
};

export const ampsKwCodec: ShareCodec<AmpsKwState> = createFlatCodec({
  defaults: ampsKwDefaults,
  keys: {
    mode: "m",
    voltage: "v",
    voltageUnit: "vu",
    current: "i",
    currentUnit: "iu",
    powerKw: "p",
    pf: "pf",
  },
  enums: {
    mode: ["amps-to-kw", "kw-to-amps"],
    voltageUnit: voltageUnitValues,
    currentUnit: currentUnitValues,
  },
});

export const ampsKwExamples: ToolExample<AmpsKwState>[] = [
  {
    id: "amps-to-kw",
    label: "400 V · 10 A · pf 0.8",
    state: { ...ampsKwDefaults },
  },
  {
    id: "kw-to-amps",
    label: "400 V · 5.543 kW · pf 0.8",
    state: { ...ampsKwDefaults, mode: "kw-to-amps" },
  },
];

export type ThreePhaseState = {
  mode: string;
  voltage: string;
  voltageUnit: string;
  current: string;
  currentUnit: string;
  power: string;
  powerUnit: string;
  pf: string;
};

export const threePhaseDefaults: ThreePhaseState = {
  mode: "from-current",
  voltage: "400",
  voltageUnit: "V",
  current: "10",
  currentUnit: "A",
  power: "5543",
  powerUnit: "W",
  pf: "0.8",
};

export const threePhaseCodec: ShareCodec<ThreePhaseState> = createFlatCodec({
  defaults: threePhaseDefaults,
  keys: {
    mode: "m",
    voltage: "v",
    voltageUnit: "vu",
    current: "i",
    currentUnit: "iu",
    power: "p",
    powerUnit: "pu",
    pf: "pf",
  },
  enums: {
    mode: ["from-current", "from-power"],
    voltageUnit: voltageUnitValues,
    currentUnit: currentUnitValues,
    powerUnit: powerUnitValues,
  },
});

export const threePhaseExamples: ToolExample<ThreePhaseState>[] = [
  {
    id: "from-current",
    label: "400 V · 10 A · pf 0.8",
    state: { ...threePhaseDefaults },
  },
  {
    id: "from-power",
    label: "400 V · 5543 W · pf 0.8",
    state: { ...threePhaseDefaults, mode: "from-power" },
  },
];

export type VoltageDropState = {
  material: string;
  circuit: string;
  length: string;
  lengthUnit: string;
  current: string;
  currentUnit: string;
  section: string;
  temp: string;
  pf: string;
  xPerKm: string;
  nominal: string;
  voltageUnit: string;
};

export const voltageDropDefaults: VoltageDropState = {
  material: "copper",
  circuit: "three-phase",
  length: "100",
  lengthUnit: "m",
  current: "80",
  currentUnit: "A",
  section: "25",
  temp: "70",
  pf: "0.85",
  xPerKm: "0.08",
  nominal: "400",
  voltageUnit: "V",
};

export const voltageDropCodec: ShareCodec<VoltageDropState> = createFlatCodec({
  defaults: voltageDropDefaults,
  keys: {
    material: "mat",
    circuit: "cir",
    length: "l",
    lengthUnit: "lu",
    current: "i",
    currentUnit: "iu",
    section: "a",
    temp: "t",
    pf: "pf",
    xPerKm: "x",
    nominal: "vn",
    voltageUnit: "vu",
  },
  enums: {
    material: ["copper", "aluminium"],
    circuit: ["three-phase", "single-phase"],
    lengthUnit: lengthUnitValues,
    currentUnit: currentUnitValues,
    voltageUnit: voltageUnitValues,
  },
});

export const voltageDropExamples: ToolExample<VoltageDropState>[] = [
  {
    id: "cu-3ph-20c",
    label: "Cu 25 mm² · 100 A · 100 m · 20 °C",
    state: {
      ...voltageDropDefaults,
      current: "100",
      temp: "20",
      pf: "1",
      xPerKm: "0",
    },
  },
  {
    id: "cu-1ph",
    label: "Cu 10 mm² single-phase · 230 V",
    state: {
      ...voltageDropDefaults,
      circuit: "single-phase",
      length: "50",
      current: "20",
      section: "10",
      temp: "20",
      pf: "0.9",
      xPerKm: "0.08",
      nominal: "230",
    },
  },
];

export type AdiabaticState = {
  material: string;
  kMode: string;
  initialTemp: string;
  finalTemp: string;
  customK: string;
  current: string;
  currentUnit: string;
  duration: string;
  timeUnit: string;
};

export const adiabaticDefaults: AdiabaticState = {
  material: "copper",
  kMode: "pvc",
  initialTemp: "70",
  finalTemp: "160",
  customK: "115",
  current: "10",
  currentUnit: "kA",
  duration: "1",
  timeUnit: "s",
};

export const adiabaticCodec: ShareCodec<AdiabaticState> = createFlatCodec({
  defaults: adiabaticDefaults,
  keys: {
    material: "mat",
    kMode: "ins",
    initialTemp: "ti",
    finalTemp: "tf",
    customK: "k",
    current: "i",
    currentUnit: "iu",
    duration: "t",
    timeUnit: "tu",
  },
  enums: {
    material: ["copper", "aluminium"],
    kMode: ["pvc", "xlpe", "custom-k"],
    currentUnit: currentUnitValues,
    timeUnit: timeUnitValues,
  },
});

export const adiabaticExamples: ToolExample<AdiabaticState>[] = [
  {
    id: "cu-pvc-10ka",
    label: "Cu PVC · 10 kA · 1 s",
    state: { ...adiabaticDefaults },
  },
  {
    id: "cu-xlpe-20ka",
    label: "Cu XLPE · 20 kA · 0.2 s",
    state: {
      ...adiabaticDefaults,
      kMode: "xlpe",
      initialTemp: "90",
      finalTemp: "250",
      current: "20",
      duration: "0.2",
    },
  },
];

export type LvFaultCurrentState = {
  preset: string;
  rating: string;
  ratingUnit: string;
  voltage: string;
  voltageUnit: string;
  percentZ: string;
  xOverR: string;
  voltageFactor: string;
  length: string;
  lengthUnit: string;
  section: string;
  material: string;
  temp: string;
  xPerKm: string;
};

export const lvFaultCurrentDefaults: LvFaultCurrentState = {
  preset: "1000",
  rating: "1000",
  ratingUnit: "kVA",
  voltage: "400",
  voltageUnit: "V",
  percentZ: "5",
  xOverR: "6",
  voltageFactor: "1",
  length: "50",
  lengthUnit: "m",
  section: "95",
  material: "copper",
  temp: "70",
  xPerKm: "0.08",
};

export const lvFaultCurrentCodec: ShareCodec<LvFaultCurrentState> = createFlatCodec({
  defaults: lvFaultCurrentDefaults,
  keys: {
    preset: "pr",
    rating: "s",
    ratingUnit: "su",
    voltage: "v",
    voltageUnit: "vu",
    percentZ: "uk",
    xOverR: "xr",
    voltageFactor: "c",
    length: "l",
    lengthUnit: "lu",
    section: "a",
    material: "mat",
    temp: "t",
    xPerKm: "x",
  },
  enums: {
    preset: ["custom", "100", "250", "500", "630", "1000", "1600", "2500"],
    ratingUnit: apparentPowerUnitValues,
    voltageUnit: voltageUnitValues,
    material: ["copper", "aluminium"],
    lengthUnit: lengthUnitValues,
  },
});

export const lvFaultCurrentExamples: ToolExample<LvFaultCurrentState>[] = [
  {
    id: "1000-50m",
    label: "1000 kVA · 5 % · 50 m 95 mm² Cu",
    state: { ...lvFaultCurrentDefaults },
  },
  {
    id: "500-20m",
    label: "500 kVA · 4 % · 20 m 50 mm² Al",
    state: {
      ...lvFaultCurrentDefaults,
      preset: "500",
      rating: "500",
      percentZ: "4",
      xOverR: "5",
      length: "20",
      section: "50",
      material: "aluminium",
    },
  },
];

export const toolShare = {
  "amps-kw": { codec: ampsKwCodec, examples: ampsKwExamples },
  "three-phase": { codec: threePhaseCodec, examples: threePhaseExamples },
  "voltage-drop": { codec: voltageDropCodec, examples: voltageDropExamples },
  adiabatic: { codec: adiabaticCodec, examples: adiabaticExamples },
  "lv-fault-current": { codec: lvFaultCurrentCodec, examples: lvFaultCurrentExamples },
} as const;

export function getToolExamples(slug: string): ToolExample<unknown>[] {
  if (Object.prototype.hasOwnProperty.call(toolShare, slug)) {
    return toolShare[slug as ToolSlug].examples as ToolExample<unknown>[];
  }
  return [];
}
