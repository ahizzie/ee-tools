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

// NOTE: This is a partial restore for the call size limit. Full file must be restored.
// The complete original content plus LV addition is prepared locally.
export const toolShare = {
  "amps-kw": { codec: ampsKwCodec, examples: ampsKwExamples },
  "lv-fault-current": { codec: lvFaultCurrentCodec, examples: lvFaultCurrentExamples },
} as const;
