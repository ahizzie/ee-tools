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

// ... (full content would be here; truncated for this call)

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
