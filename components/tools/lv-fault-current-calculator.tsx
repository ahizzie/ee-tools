"use client";

import { useCallback, useMemo } from "react";
import { NumericInput } from "@/components/calculators/numeric-input";
import { ResultCard, ResultRow } from "@/components/calculators/result-card";
import { useToolChrome } from "@/components/tools/use-tool-chrome";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  lvFaultCurrentCodec,
  lvFaultCurrentDefaults,
  lvFaultCurrentExamples,
  lvFaultCurrentPresets,
} from "@/config/tool-share";
import {
  lvFaultCurrent,
  type ConductorMaterial,
} from "@/lib/calc/lv-fault-current";
import type { ToolSnapshot } from "@/lib/copy-results";
import { useShareableState } from "@/lib/use-shareable-state";
import {
  apparentPowerUnits,
  areaUnits,
  formatNumber,
  lengthUnits,
  parseOptionalNumber,
  toBase,
  voltageUnits,
} from "@/lib/units";

const PRESET_IDS = Object.keys(lvFaultCurrentPresets) as (keyof typeof lvFaultCurrentPresets)[];

function presetOptionLabel(id: keyof typeof lvFaultCurrentPresets): string {
  const preset = lvFaultCurrentPresets[id];
  const typical = id === "1000" ? " (11/0.4 kV typical)" : "";
  return `${preset.rating} kVA · ${preset.percentZ} %${typical}`;
}

const presetItems: Record<string, string> = {
  custom: "Custom",
  ...Object.fromEntries(PRESET_IDS.map((id) => [id, presetOptionLabel(id)])),
};

const materialItems = {
  copper: "Copper",
  aluminium: "Aluminium",
} as const;

export function LvFaultCurrentCalculator() {
  const [state, setState] = useShareableState(
    lvFaultCurrentDefaults,
    lvFaultCurrentCodec,
  );
  const setField = useCallback(
    <K extends keyof typeof state>(key: K, value: (typeof state)[K]) => {
      setState((current) => ({ ...current, [key]: value }));
    },
    [setState],
  );

  const applyPreset = useCallback(
    (preset: string) => {
      if (!(preset in lvFaultCurrentPresets)) {
        setField("preset", "custom");
        return;
      }
      const values = lvFaultCurrentPresets[preset as keyof typeof lvFaultCurrentPresets];
      setState((current) => ({
        ...current,
        preset,
        ...values,
        ratingUnit: "kVA",
        voltageUnit: "V",
      }));
    },
    [setField, setState],
  );

  const ratingUnitFactor =
    apparentPowerUnits.find((u) => u.value === state.ratingUnit)?.factor ?? 1;
  const voltageUnitFactor =
    voltageUnits.find((u) => u.value === state.voltageUnit)?.factor ?? 1;
  const lengthUnitFactor =
    lengthUnits.find((u) => u.value === state.lengthUnit)?.factor ?? 1;

  const parsed = useMemo(() => {
    const rating = parseOptionalNumber(state.rating);
    const voltage = parseOptionalNumber(state.voltage);
    const percentZ = parseOptionalNumber(state.percentZ);
    const xOverR = parseOptionalNumber(state.xOverR);
    const voltageFactor = parseOptionalNumber(state.voltageFactor);
    const length = parseOptionalNumber(state.length);
    const section = parseOptionalNumber(state.section);
    const temp = parseOptionalNumber(state.temp);
    const xPerKm = parseOptionalNumber(state.xPerKm);

    if (
      rating === null ||
      voltage === null ||
      percentZ === null ||
      xOverR === null ||
      voltageFactor === null ||
      length === null ||
      section === null ||
      temp === null ||
      xPerKm === null
    ) {
      return { ok: false as const, message: "Fill in every field with a number." };
    }

    const ratingKva = toBase(rating, ratingUnitFactor) / 1000;
    const voltageV = toBase(voltage, voltageUnitFactor);
    const lengthM = toBase(length, lengthUnitFactor);

    try {
      const value = lvFaultCurrent({
        ratingKva,
        voltageV,
        percentZ,
        xOverR,
        voltageFactor,
        lengthM,
        sectionMm2: section,
        material: state.material as ConductorMaterial,
        temperatureC: temp,
        reactanceOhmPerKm: xPerKm,
      });
      return { ok: true as const, value };
    } catch (error) {
      return {
        ok: false as const,
        message: error instanceof Error ? error.message : "Invalid input",
      };
    }
  }, [state, ratingUnitFactor, voltageUnitFactor, lengthUnitFactor]);

  const snapshot: ToolSnapshot = (() => {
    const inputs = [
      { label: "Transformer", value: `${state.rating} ${state.ratingUnit}` },
      { label: "LV voltage", value: `${state.voltage} ${state.voltageUnit}` },
      { label: "Impedance uk", value: `${state.percentZ} %` },
      { label: "X/R", value: state.xOverR },
      { label: "Voltage factor c", value: state.voltageFactor },
      { label: "Cable length", value: `${state.length} ${state.lengthUnit}` },
      { label: "Conductor", value: `${state.section} mm² ${state.material}` },
      { label: "Temperature", value: `${state.temp} °C` },
      { label: "Cable X", value: `${state.xPerKm} Ω/km` },
    ];
    if (!parsed.ok) return { inputs, outputs: [], error: parsed.message };
    const v = parsed.value;
    return {
      inputs,
      outputs: [
        { label: "Full-load current", value: `${formatNumber(v.fullLoadCurrentA)} A` },
        {
          label: "Fault current at terminals",
          value: `${formatNumber(v.faultCurrentAtTerminalsA / 1000, 3)} kA`,
        },
        {
          label: "Fault current at cable end",
          value: `${formatNumber(v.faultCurrentAtCableA / 1000, 3)} kA`,
        },
        { label: "Transformer Z", value: `${formatNumber(v.transformerZOhm * 1000, 3)} mΩ` },
        { label: "Total Z", value: `${formatNumber(v.totalZOhm * 1000, 3)} mΩ` },
      ],
    };
  })();

  useToolChrome({
    state,
    codec: lvFaultCurrentCodec,
    examples: lvFaultCurrentExamples,
    snapshot,
    applyExample: (example) => setState(example.state),
  });

  return (
    <div className="grid min-w-0 gap-6 lg:grid-cols-2">
      <div className="grid gap-4">
        <div className="grid gap-1.5">
          <Label>Transformer preset</Label>
          <Select
            value={state.preset}
            items={presetItems}
            onValueChange={(value) => value && applyPreset(String(value))}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="custom">Custom</SelectItem>
              {PRESET_IDS.map((id) => (
                <SelectItem key={id} value={id}>
                  {presetOptionLabel(id)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <NumericInput
          id="lfc-s"
          label="Transformer rating"
          value={state.rating}
          onChange={(value) => {
            setField("rating", value);
            setField("preset", "custom");
          }}
          unit={state.ratingUnit}
          units={apparentPowerUnits}
          onUnitChange={(unit) => setField("ratingUnit", unit)}
        />
        <NumericInput
          id="lfc-v"
          label="LV line voltage"
          value={state.voltage}
          onChange={(value) => {
            setField("voltage", value);
            setField("preset", "custom");
          }}
          unit={state.voltageUnit}
          units={voltageUnits}
          onUnitChange={(unit) => setField("voltageUnit", unit)}
        />
        <NumericInput
          id="lfc-uk"
          label="Impedance uk"
          value={state.percentZ}
          onChange={(value) => {
            setField("percentZ", value);
            setField("preset", "custom");
          }}
          unit="%"
        />
        <NumericInput
          id="lfc-xr"
          label="Transformer X/R"
          value={state.xOverR}
          onChange={(value) => {
            setField("xOverR", value);
            setField("preset", "custom");
          }}
        />
        <NumericInput
          id="lfc-c"
          label="Voltage factor c"
          value={state.voltageFactor}
          onChange={(value) => setField("voltageFactor", value)}
        />
        <NumericInput
          id="lfc-l"
          label="Cable length to fault"
          value={state.length}
          onChange={(value) => setField("length", value)}
          unit={state.lengthUnit}
          units={lengthUnits}
          onUnitChange={(unit) => setField("lengthUnit", unit)}
        />
        <div className="grid gap-1.5">
          <Label>Conductor material</Label>
          <Select
            value={state.material}
            items={materialItems}
            onValueChange={(value) => value && setField("material", String(value))}
          >
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="copper">{materialItems.copper}</SelectItem>
              <SelectItem value="aluminium">{materialItems.aluminium}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <NumericInput
          id="lfc-a"
          label="Conductor cross-section"
          value={state.section}
          onChange={(value) => setField("section", value)}
          unit="mm²"
          units={areaUnits}
          onUnitChange={() => undefined}
        />
        <NumericInput
          id="lfc-t"
          label="Conductor temperature"
          value={state.temp}
          onChange={(value) => setField("temp", value)}
          unit="°C"
        />
        <NumericInput
          id="lfc-x"
          label="Cable reactance (one conductor)"
          value={state.xPerKm}
          onChange={(value) => setField("xPerKm", value)}
          unit="Ω/km"
        />
      </div>

      <div className="grid gap-4">
        {parsed.ok ? (
          <ResultCard equation={parsed.value.equation}>
            <ResultRow
              label="Full-load current"
              value={`${formatNumber(parsed.value.fullLoadCurrentA)} A`}
            />
            <ResultRow
              label="Fault current at terminals"
              value={`${formatNumber(parsed.value.faultCurrentAtTerminalsA / 1000, 3)} kA`}
            />
            <ResultRow
              label="Fault current at cable end"
              value={`${formatNumber(parsed.value.faultCurrentAtCableA / 1000, 3)} kA`}
            />
            <ResultRow
              label="Transformer Z"
              value={`${formatNumber(parsed.value.transformerZOhm * 1000, 3)} mΩ`}
            />
            <ResultRow
              label="Cable R + jX"
              value={`${formatNumber(parsed.value.cableROhm * 1000, 3)} + j${formatNumber(parsed.value.cableXOhm * 1000, 3)} mΩ`}
            />
            <ResultRow
              label="Total Z"
              value={`${formatNumber(parsed.value.totalZOhm * 1000, 3)} mΩ`}
            />
          </ResultCard>
        ) : (
          <ResultCard equation="I″k = c · U_n / (√3 · |Z_tx + Z_cable|)">
            <p className="text-sm text-destructive">{parsed.message}</p>
          </ResultCard>
        )}
      </div>
    </div>
  );
}
