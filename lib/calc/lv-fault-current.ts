import { assertInRange, assertNonNegative, assertPositive } from "./assert";
import {
  conductorResistivity,
  DEFAULT_REACTANCE_OHM_PER_KM,
  VOLTAGE_DROP_TEMP_MAX_C,
  VOLTAGE_DROP_TEMP_MIN_C,
  type ConductorMaterial,
} from "./voltage-drop";

export type { ConductorMaterial };

/** Typical transformer X/R if not overridden. */
export const DEFAULT_TRANSFORMER_X_OVER_R = 5;

/** Voltage factor c (IEC 60909 style). 1.0 for nominal; 1.05 common for LV max. */
export const DEFAULT_VOLTAGE_FACTOR = 1.0;

export type LvFaultCurrentInput = {
  /** Transformer rated apparent power (kVA). */
  ratingKva: number;
  /** LV nominal line-to-line voltage (V). */
  voltageV: number;
  /** Transformer short-circuit impedance uk (%). */
  percentZ: number;
  /** Transformer X/R ratio. */
  xOverR: number;
  /** Voltage factor c. */
  voltageFactor: number;
  /** Cable length from LV terminals to fault (m). */
  lengthM: number;
  /** Cable conductor cross-section (mm²). */
  sectionMm2: number;
  material: ConductorMaterial;
  /** Conductor temperature for resistance (°C). */
  temperatureC: number;
  /** Cable reactance of one conductor (Ω/km). */
  reactanceOhmPerKm: number;
};

export type LvFaultCurrentResult = {
  /** Full-load current at LV (A). */
  fullLoadCurrentA: number;
  /** Prospective fault current at LV terminals (A). */
  faultCurrentAtTerminalsA: number;
  /** Prospective fault current at end of cable (A). */
  faultCurrentAtCableA: number;
  /** Transformer impedance (Ω). */
  transformerZOhm: number;
  transformerROhm: number;
  transformerXOhm: number;
  /** Cable impedance (Ω). */
  cableROhm: number;
  cableXOhm: number;
  /** Total impedance at fault point (Ω). */
  totalZOhm: number;
  equation: string;
};

export function lvFaultCurrent(input: LvFaultCurrentInput): LvFaultCurrentResult {
  const {
    ratingKva,
    voltageV,
    percentZ,
    xOverR,
    voltageFactor,
    lengthM,
    sectionMm2,
    material,
    temperatureC,
    reactanceOhmPerKm,
  } = input;

  assertPositive(ratingKva, "Transformer rating (kVA)");
  assertPositive(voltageV, "LV voltage (V)");
  assertPositive(percentZ, "Impedance (%)");
  assertNonNegative(xOverR, "Transformer X/R");
  assertPositive(voltageFactor, "Voltage factor");
  assertNonNegative(lengthM, "Cable length (m)");
  assertPositive(sectionMm2, "Conductor cross-section (mm²)");
  assertInRange(
    temperatureC,
    VOLTAGE_DROP_TEMP_MIN_C,
    VOLTAGE_DROP_TEMP_MAX_C,
    "Conductor temperature (°C)",
  );
  assertNonNegative(reactanceOhmPerKm, "Cable reactance");

  const sVa = ratingKva * 1000;
  const zTx = (percentZ / 100) * (voltageV * voltageV) / sVa;
  const denom = Math.sqrt(1 + xOverR * xOverR);
  const rTx = zTx / denom;
  const xTx = rTx * xOverR;

  const rho = conductorResistivity(material, temperatureC);
  const rCable = (rho * lengthM) / sectionMm2;
  const xCable = (reactanceOhmPerKm * lengthM) / 1000;

  const rTot = rTx + rCable;
  const xTot = xTx + xCable;
  const zTot = Math.sqrt(rTot * rTot + xTot * xTot);

  const fullLoad = sVa / (Math.sqrt(3) * voltageV);
  const iTerm = (voltageFactor * voltageV) / (Math.sqrt(3) * zTx);
  const iCable = zTot > 0 ? (voltageFactor * voltageV) / (Math.sqrt(3) * zTot) : Infinity;

  const equation =
    "I″k = c · U_n / (√3 · |Z_tx + Z_cable|),  Z_tx = (uk/100) · U_n² / S";

  return {
    fullLoadCurrentA: fullLoad,
    faultCurrentAtTerminalsA: iTerm,
    faultCurrentAtCableA: iCable,
    transformerZOhm: zTx,
    transformerROhm: rTx,
    transformerXOhm: xTx,
    cableROhm: rCable,
    cableXOhm: xCable,
    totalZOhm: zTot,
    equation,
  };
}
