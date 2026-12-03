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

// Temporary placeholder – full restore needed
export const toolShare = {} as const;
