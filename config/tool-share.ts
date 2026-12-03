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
  "protection-curves": { codec: protectionCurvesCodec, examples: protectionCurvesExamples },
  "protection-ct-alf": { codec: protectionCtAlfCodec, examples: protectionCtAlfExamples },
  "metering-ct-burden": { codec: meteringCtBurdenCodec, examples: meteringCtBurdenExamples },
  "battery-sizing": { codec: batterySizingCodec, examples: batterySizingExamples },
  "lv-fault-current": { codec: lvFaultCurrentCodec, examples: lvFaultCurrentExamples },
} as const;

export function getToolExamples(slug: string): ToolExample<unknown>[] {
  if (Object.prototype.hasOwnProperty.call(toolShare, slug)) {
    return toolShare[slug as ToolSlug].examples as ToolExample<unknown>[];
  }
  return [];
}
