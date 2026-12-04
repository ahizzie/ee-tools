import { describe, expect, it } from "vitest";
import { lvFaultCurrent } from "./lv-fault-current";

describe("lvFaultCurrent", () => {
  it("matches infinite-bus terminal fault for 1000 kVA 400 V 5%", () => {
    const result = lvFaultCurrent({
      ratingKva: 1000,
      voltageV: 400,
      percentZ: 5,
      xOverR: 5,
      voltageFactor: 1,
      lengthM: 0,
      sectionMm2: 1,
      material: "copper",
      temperatureC: 20,
      reactanceOhmPerKm: 0,
    });
    const fullLoad = 1_000_000 / (Math.sqrt(3) * 400);
    expect(result.fullLoadCurrentA).toBeCloseTo(fullLoad, 6);
    expect(result.faultCurrentAtTerminalsA).toBeCloseTo(fullLoad / 0.05, 6);
    expect(result.faultCurrentAtCableA).toBeCloseTo(result.faultCurrentAtTerminalsA, 6);
  });

  it("reduces fault current when cable impedance is added", () => {
    const base = {
      ratingKva: 1000,
      voltageV: 400,
      percentZ: 5,
      xOverR: 5,
      voltageFactor: 1,
      sectionMm2: 95,
      material: "copper" as const,
      temperatureC: 70,
      reactanceOhmPerKm: 0.08,
    };
    const atTerm = lvFaultCurrent({ ...base, lengthM: 0 });
    const atCable = lvFaultCurrent({ ...base, lengthM: 50 });
    expect(atCable.faultCurrentAtCableA).toBeLessThan(atTerm.faultCurrentAtTerminalsA);
    expect(atCable.cableROhm).toBeGreaterThan(0);
  });

  it("rejects non-positive rating, voltage, or impedance", () => {
    const base = {
      ratingKva: 1000,
      voltageV: 400,
      percentZ: 5,
      xOverR: 5,
      voltageFactor: 1,
      lengthM: 10,
      sectionMm2: 25,
      material: "copper" as const,
      temperatureC: 20,
      reactanceOhmPerKm: 0.08,
    };
    expect(() => lvFaultCurrent({ ...base, ratingKva: 0 })).toThrow(/rating/);
    expect(() => lvFaultCurrent({ ...base, voltageV: 0 })).toThrow(/voltage/);
    expect(() => lvFaultCurrent({ ...base, percentZ: 0 })).toThrow(/Impedance/);
  });

  it("scales terminal current with voltage factor c and splits Z by X/R", () => {
    const result = lvFaultCurrent({
      ratingKva: 1000,
      voltageV: 400,
      percentZ: 5,
      xOverR: 6,
      voltageFactor: 1.05,
      lengthM: 0,
      sectionMm2: 95,
      material: "copper",
      temperatureC: 20,
      reactanceOhmPerKm: 0.08,
    });
    const zTx = (0.05 * 400 * 400) / 1_000_000;
    const rTx = zTx / Math.sqrt(1 + 36);
    expect(result.transformerZOhm).toBeCloseTo(zTx, 10);
    expect(result.transformerROhm).toBeCloseTo(rTx, 10);
    expect(result.transformerXOhm).toBeCloseTo(rTx * 6, 10);
    const iNominal = 400 / (Math.sqrt(3) * zTx);
    expect(result.faultCurrentAtTerminalsA).toBeCloseTo(1.05 * iNominal, 8);
    expect(result.cableROhm).toBe(0);
    expect(result.faultCurrentAtCableA).toBeCloseTo(result.faultCurrentAtTerminalsA, 8);
  });

  it("uses temperature-adjusted copper resistivity for the cable", () => {
    const result = lvFaultCurrent({
      ratingKva: 1000,
      voltageV: 400,
      percentZ: 5,
      xOverR: 6,
      voltageFactor: 1,
      lengthM: 50,
      sectionMm2: 95,
      material: "copper",
      temperatureC: 70,
      reactanceOhmPerKm: 0.08,
    });
    const rho = 0.017241 * (1 + 0.00393 * 50);
    expect(result.cableROhm).toBeCloseTo((rho * 50) / 95, 10);
    expect(result.cableXOhm).toBeCloseTo((0.08 * 50) / 1000, 10);
  });

  it("rejects temperature outside range", () => {
    expect(() =>
      lvFaultCurrent({
        ratingKva: 500,
        voltageV: 400,
        percentZ: 4,
        xOverR: 4,
        voltageFactor: 1,
        lengthM: 20,
        sectionMm2: 50,
        material: "aluminium",
        temperatureC: 300,
        reactanceOhmPerKm: 0.08,
      }),
    ).toThrow(/temperature/);
  });
});
