import type { ToolSlug } from "@/config/tools";

export type ToolAssumptions = {
  /** What the model takes as true. */
  assumes: string[];
  /** Situations where this calculator must not be used. */
  notFor: string[];
  /** Standards or clauses actually used in the model. Omit rather than invent. */
  standards: string[];
  /** Sign conventions, rounding, and display notes. */
  conventions: string[];
  /** Validation ranges the calc will reject. */
  ranges: string[];
};

export const toolAssumptions = {
  "amps-kw": {
    assumes: [
      "Balanced three-phase sinusoidal quantities with a displacement power factor (cos φ).",
      "Line-to-line voltage. Amps → kW uses P(kW) = √3 · V_L · I_L · cosφ / 1000; kW → amps inverts that. The same engine as the 3-phase power tool, without Q or S.",
      "Enter either line current or active power in kW — not both.",
    ],
    notFor: [
      "Unbalanced systems, harmonics, true (wattmeter) PF, single-phase, or motor starting / inrush.",
      "Reactive or apparent power (use 3-Phase Power & Current). DC Ohm’s law (removed; /tools/ohms-law redirects here).",
    ],
    standards: [
      "IEC-style line-to-line formulation; 400 V is a typical IEC 60038 LV default, not a voltage-band check.",
    ],
    conventions: [
      "Power factor is a displacement factor in 0–1, not a percentage and not signed.",
      "Active power is reported in kW. Current uses the selected SI prefix; voltage is converted to volts internally.",
      "Display rounding matches the other tools (up to four decimal places or scientific notation).",
    ],
    ranges: [
      "Line-to-line voltage > 0, line current ≥ 0, active power ≥ 0.",
      "Power factor must be between 0 and 1. Current cannot be solved from power when PF = 0.",
    ],
  },
  "three-phase": {
    assumes: [
      "Balanced three-phase sinusoidal quantities with a displacement power factor (cos φ).",
      "Voltage is line-to-line. P = √3 · V_L · I_L · cosφ, S = √3 · V_L · I_L, Q = √3 · V_L · I_L · sinφ with sinφ = √(1 − cos²φ).",
      "You may enter line current, or active power to solve for current.",
    ],
    notFor: [
      "Unbalanced systems, harmonics, or true (wattmeter) power factor versus displacement PF.",
      "Single-phase circuits, motor starting / inrush, or transient currents.",
      "Lag versus lead: Q is reported as a positive magnitude, not a signed reactive flow.",
    ],
    standards: [
      "IEC-style line-to-line formulation; 400 V is a typical IEC 60038 LV default, not a voltage-band check.",
    ],
    conventions: [
      "Power factor is a displacement factor in 0–1, not a percentage and not signed.",
      "Active, reactive, and apparent power share the selected watt / var / VA prefix.",
      "Display rounding matches the other tools (up to four decimal places or scientific notation).",
    ],
    ranges: [
      "Line-to-line voltage > 0, line current ≥ 0, active power ≥ 0.",
      "Power factor must be between 0 and 1. Current cannot be solved from power when PF = 0.",
    ],
  },
  "voltage-drop": {
    assumes: [
      "Simplified IEC-style drop ΔU = k · I · (R cosφ + X sinφ), with k = √3 (three-phase) or 2 (single-phase loop).",
      "Conductor resistance from R = ρ_θ · L / A, with ρ_θ = ρ₂₀ (1 + α (θ − 20 °C)). Copper ρ₂₀ = 0.017241 Ω·mm²/m, α = 0.00393; aluminium ρ₂₀ = 0.028264 Ω·mm²/m, α = 0.00403.",
      "Optional series reactance of one conductor (default 0.08 Ω/km). Set X = 0 to ignore reactance. Constant RMS load current.",
    ],
    notFor: [
      "Current-carrying capacity / ampacity. Use Cable CCC (AS/NZS 3008) for a tabulated I_z lookup; this is not an AS/NZS 3000 or IEC 60364 rating-table tool.",
      "Motor starting voltage dip, harmonics, unbalance, parallel cables, armour, or installation-method factors.",
      "DC circuits, or treating the result as a code-compliance voltage-drop limit.",
    ],
    standards: [
      "IEC-style copper/aluminium resistivity coefficients (IEC 60228-type 20 °C values). Not a full IEC 60364 Annex G voltage-drop calculation.",
    ],
    conventions: [
      "Three-phase nominal voltage is line-to-line; single-phase is line-to-neutral with the factor of 2 for the go-and-return loop.",
      "Temperature is conductor temperature, not ambient. Power factor is displacement 0–1.",
      "Percent drop is 100 · ΔU / V_n. Display rounding as for the other tools.",
    ],
    ranges: [
      "Length > 0, load current ≥ 0, cross-section > 0, nominal voltage > 0, reactance ≥ 0.",
      "Power factor 0–1. Conductor temperature between −50 °C and 250 °C.",
    ],
  },
  "cable-ccc-asnzs": {
    assumes: [
      "Exact-match table lookup of base tabulated current-carrying capacity I_z from the loaded AS/NZS 3008.1.1 dataset. No interpolation between sizes and no invented ampacity.",
      "AS/NZS 3000 (Wiring Rules) is the installation / selection obligation; the CCC tables and selection methodology live in AS/NZS 3008. This MVP targets Part 1.1 typical Australian conditions, edition 2017, until licensed 2025 or 3008.1.2 tables are loaded.",
      "Shipped data files contain lookup paths (Cu/Al, V-90/X-90, multicore, unenclosed or enclosed in air) with empty ratings. A result is returned only when a licensed cell with tableId and columnId is present.",
      "Correction / derating factors (ambient, grouping, soil, burial depth) are not applied. I_z is the base tabulated value for the selected path, or the lookup fails closed.",
    ],
    notFor: [
      "Treating an empty-table error as a rating, or using blog / calculator websites as a substitute for the licensed standard.",
      "AS/NZS 3008.1.2 New Zealand-condition tables, the 2025 edition’s renumbered tables, single-core, buried, or V-75 paths until those datasets are loaded with citations.",
      "Voltage drop, earth-fault loop impedance, short-circuit CSA, protective-device rating, or maximum-demand calculations.",
      "NEC/AWG or IEC 60364-5-52 ampacity tables, or manufacturer fuse libraries.",
    ],
    standards: [
      "AS/NZS 3000:2018 Electrical installations (Wiring Rules): conductors must be selected with adequate current-carrying capacity; the Wiring Rules refer to AS/NZS 3008 for tabulated CCC rather than owning the main rating tables.",
      "AS/NZS 3008.1.1:2017 (intended loaded edition for this file): tabulated CCC and correction factors. AS/NZS 3008.1.1:2025 is the current Part 1.1 edition (published 19 December 2025); table identifiers may differ — set the dataset edition to the copy you load.",
      "AS/NZS 3008.1.2:2017 covers typical New Zealand installation conditions and is not loaded in this MVP.",
    ],
    conventions: [
      "Insulation labels V-90 and X-90 are AS/NZS 3008 family names (PVC 90 °C and XLPE 90 °C). Arrangement is multicore only in the shipped path list.",
      "Display current in amperes with the same rounding as the other tools. Citation always includes standard, edition, table, and column when a rating exists.",
      "Share URLs use mat, ins, arr, inst, and a (mm²). Unknown enum values fall back to the tool default.",
    ],
    ranges: [
      "Conductor size must be a finite number greater than zero (mm²). The size must match a loaded table row exactly.",
      "Material, insulation, arrangement, and installation must match a registered path. Missing paths, empty rating arrays, and uncited numbers are rejected.",
    ],
  },
  adiabatic: {
    assumes: [
      "IEC 60364-4-43 / IEC 60949 adiabatic heating: S = I · √t / k, with k = k₀ · √ln((θ_f + β) / (θ_i + β)).",
      "Material constants: copper k₀ = 226, β = 234.5; aluminium k₀ = 148, β = 228. Presets PVC 70 → 160 °C and XLPE/EPR 90 → 250 °C, or a user-entered k.",
      "Heating is treated as adiabatic. Durations over 5 s are flagged; the formula is still evaluated without a non-adiabatic correction.",
    ],
    notFor: [
      "Current-carrying capacity / CCC (use Cable CCC (AS/NZS 3008) for tabulated I_z; this is not an AS/NZS 3000 or IEC 60364 rating table).",
      "Screens, armour, sheaths, or non-adiabatic heating (IEC 60949 method B). Replacing a manufacturer let-through / I²t study.",
    ],
    standards: [
      "IEC 60364-4-43 (adiabatic duration typically ≤ 5 s; PVC and XLPE short-circuit temperature limits).",
      "IEC 60949 Annex A k-factor constants for copper and aluminium conductors.",
    ],
    conventions: [
      "Current is RMS short-circuit current. Duration is converted to seconds. S is a calculated minimum CSA, not a standard cable size.",
      "Final temperature must exceed initial. Display rounding matches the other tools.",
    ],
    ranges: [
      "Short-circuit current > 0, fault duration > 0, k-factor > 0.",
      "Initial and final conductor temperatures between −50 °C and 400 °C, with θ_f > θ_i.",
    ],
  },
  "protection-curves": {
    assumes: [
      "IEC 60255-151 inverse-time: t = TMS · k / ((I / Iₛ)^α − 1) for Standard, Very, Extremely, and Long-time Inverse (c = 0).",
      "Independent (definite) time uses a constant t> for I ≥ I>. Optional I>> (50) element: if I ≥ I>>, t = t>>.",
      "Fuse overlays are generic IEC 60269-style gG / aM mid-band melting approximations (log–log I/In), not a manufacturer curve.",
      "Currents are primary amperes. No CT ratio, saturation, or composite error is applied. Default grading highlight is 50 ms between successive operating layers.",
    ],
    notFor: [
      "Manufacturer-specific fuse melting or total-clearing data, or ANSI/IEEE C37.112 curves.",
      "Directional, voltage-restrained, differential, thermal, or reset / disk-emulation models.",
      "Replacing a coordination study that needs CT ratio, vendor accuracy bands, or type-tested TCC files.",
    ],
    standards: [
      "IEC 60255-151 (IEC A / B / C / LTI constants k, α).",
      "IEC 60269 fuse classes gG and aM — generic mid-band melting only, not the standard’s gates as a pass/fail test.",
    ],
    conventions: [
      "Times in seconds, currents in primary amperes. I>> must be greater than I> when set.",
      "Fuse curves start at the first tabulated multiple (~1.6× In for gG, ~4× In for aM).",
      "Grading Δt is ordered fastest → slowest at the stated fault level and is highlighted when below 50 ms.",
    ],
    ranges: [
      "I> pickup > 0, TMS > 0 and ≤ 10 (IDMT), t> ≥ 0, fuse In > 0.",
      "I>> > I> when set; t>> ≥ 0 when I>> is set. Fault levels > 0, with minimum ≤ maximum.",
    ],
  },
  "protection-ct-alf": {
    assumes: [
      "Steady RMS dimensioning: effective ALF ALFs = ALFo · (Iₛ² Rct + S) / (Iₛ² Rct + Iₛ² (Rw + Rr)), required ALFr = SF · I_f / CTₚ, pass when ALFs > ALFr.",
      "Copper secondary wiring ρ = 1.72×10⁻⁸ Ω·m. Loop resistance uses twice the one-way length (Rw ∝ 2L).",
      "No remnant flux, no kneepoint / Vk check, no transient dimensioning factor.",
    ],
    notFor: [
      "IEC 61869-2 transient performance (TPX/TPY/TPZ, Ktd, Vk), or replacing a manufacturer ALF / Vk calculation.",
      "Metering CTs (use Metering CT Burden). Capacitive burdens or composite-error certification.",
    ],
    standards: [
      "Accuracy-limit-factor concept from IEC / BS EN 61869-2.",
      "Method aligned with Cahier Technique No. 194 as implemented in the Powersystems UK “Calculate Protection and Metering CTs v1.2” protection-ALF sheet.",
    ],
    conventions: [
      "Wiring length L is one-way; the loop is 2L. Secondary is typically 1 A or 5 A.",
      "“Adequate” means ALFs is strictly greater than ALFr. Display rounding as for the other tools.",
    ],
    ranges: [
      "CT primary, CT secondary, rated burden, rated ALF, and safety factor > 0. Fault current, Rct, relay burden, and length ≥ 0. Wiring CSA > 0.",
      "Rated ALF 1–100, safety factor 0.5–10, wiring cross-section ≤ 1000 mm².",
    ],
  },
  "metering-ct-burden": {
    assumes: [
      "A metering CT is only guaranteed to its accuracy class when the connected circuit burden sits between 25 % and 100 % of rated VA (B).",
      "Three-phase load current I_l = S / (√3 · V · Vpu); secondary Iₛ = I_l / (CTₚ / CTₛ). Circuit burden Btot = Iₛ² (Rw + Rr + Rextra).",
      "Copper wiring ρ = 1.72×10⁻⁸ Ω·m. Wiring length L is the loop length (Rw = ρ L / A), not twice a one-way run.",
    ],
    notFor: [
      "Protection CTs (use Protection CT ALF). Choosing 0.2s vs 0.5 class beyond the 25–100 % burden window.",
      "Temperature correction of leads, or treating the result as a calibration certificate.",
    ],
    standards: [
      "BS EN 61869-2: class accuracy is specified for 25–100 % of rated burden.",
      "Method aligned with the Powersystems UK “Calculate Protection and Metering CTs v1.2” metering-burden sheet.",
    ],
    conventions: [
      "System voltage is line-to-line. Voltage deviation is per-unit (e.g. 0.94), not percent.",
      "Wiring length is the full loop, unlike the protection-CT tool’s one-way × 2 convention.",
      "Status is under (< 25 %), ok (25–100 %), or over (> 100 %) of rated burden.",
    ],
    ranges: [
      "Load capacity, voltage, CT primary, CT secondary, and rated burden > 0. Resistances and length ≥ 0. Wiring CSA > 0.",
      "Voltage deviation 0.5–1.5 p.u. Wiring cross-section ≤ 1000 mm².",
    ],
  },
  "battery-sizing": {
    assumes: [
      "Ampere-hour method: C = (Σ standing I · T + Σ (N · I · t · n) / 3600) · Kage · Kθ · Km, with standing I from amps or P / V.",
      "Result is a 10-hour-equivalent (C10) Ah with ageing, temperature, and design-margin factors only.",
      "Suggested size is the next value on a built-in list of common C10 ratings, not a named manufacturer’s cell.",
    ],
    notFor: [
      "IEEE 485 cell sizing, Peukert / Kt discharge-rate tables, or UPS inverter batteries.",
      "Charger sizing, float voltage, DC cable voltage drop, or AC loads.",
    ],
    standards: [
      "IEC / metric switchgear practice for tripping batteries. IEEE 485 Kt tables are not applied.",
    ],
    conventions: [
      "If both standing current and power are entered, current wins. Peak current = standing + the largest of trip, close, or motor (not all three at once).",
      "Ageing is typically 1.25 (80 % remaining at end of life), design margin typically 1.10, Kθ = 1 at 25 °C.",
      "Switchgear quantity is a positive integer; operation counts are whole numbers ≥ 0. Display rounding as for the other tools.",
    ],
    ranges: [
      "DC voltage > 0, autonomy > 0 and ≤ 720 h, ageing factor 1–3, temperature factor 0.5–2.5, design margin 1–3.",
      "Standing current and power ≥ 0. Trip / close / motor currents and durations ≥ 0. Quantity ≥ 1 (integer).",
    ],
  },
  "lv-fault-current": {
    assumes: [
      "Infinite upstream bus: source impedance is the transformer plus one LV cable in series. HV network impedance, motor contribution, and parallel feeders are omitted.",
      "Transformer impedance from the nameplate short-circuit voltage: Z_tx = (uk / 100) · U_n² / S_r. It is split with the X/R ratio as R_tx = Z_tx / √(1 + (X/R)²) and X_tx = R_tx · (X/R).",
      "Cable resistance uses the same temperature-adjusted resistivity as the voltage-drop tool, R = ρ_θ · L / A with ρ_θ = ρ₂₀ (1 + α (θ − 20 °C)). Cable reactance is x (Ω/km) · L / 1000 for one conductor.",
      "Symmetrical three-phase fault current uses voltage factor c: I″k = c · U_n / (√3 · |Z|). At the LV terminals |Z| is Z_tx; at the cable end |Z| is the magnitude of (R_tx + R_cable) + j(X_tx + X_cable).",
      "Presets fill typical uk and X/R for 100–2500 kVA distribution transformers on a 400 V LV winding. The default is the 1000 kVA preset: uk = 5 %, X/R = 6, labelled as a typical 11 kV / 400 V unit.",
    ],
    notFor: [
      "A full IEC 60909 calculation. There is no transformer correction factor K_T, no peak factor κ, no DC component, and no c_max / c_min table.",
      "Phase-to-earth or phase-to-phase faults, parallel cables, generator or motor infeed, upstream HV impedance, or arc-flash incident energy.",
      "Current-carrying capacity, voltage-drop compliance, or adiabatic conductor CSA. Those are separate tools.",
      "Treating the 11 kV figure on the 1000 kVA preset as an input. Only the LV line voltage enters the formula.",
    ],
    standards: [
      "Nameplate short-circuit impedance uk (IEC 60076) converted by Z = (uk/100) · U² / S and referred to the LV winding.",
      "Voltage factor c is the IEC 60909 idea of scaling nominal voltage. The rest of IEC 60909-0 is not applied. The default c is 1.",
      "Copper and aluminium resistivity use the same IEC 60228-type 20 °C coefficients as the voltage-drop calculator (ρ₂₀ and α).",
    ],
    conventions: [
      "LV voltage is line-to-line. Rating is transformer apparent power. Default state is preset 1000: 1000 kVA, 400 V, uk 5 %, X/R 6, c = 1, 50 m of 95 mm² copper at 70 °C, x = 0.08 Ω/km.",
      "Applying a preset writes rating, uk, X/R, and 400 V, and resets the rating unit to kVA and the voltage unit to V. Editing rating, voltage, uk, or X/R marks the preset custom.",
      "Results are RMS symmetrical current. Fault current is shown in kA and impedance in mΩ. A length of 0 m reports the terminal fault at the cable end as well.",
      "Share URLs use pr (preset), s/su (rating), v/vu (LV voltage), uk, xr, c, l/lu, a (mm²), mat, t (°C), and x (Ω/km). Unknown preset or material values fall back to the default.",
    ],
    ranges: [
      "Transformer rating, LV voltage, impedance uk, voltage factor c, and conductor cross-section must be greater than zero.",
      "Cable length, transformer X/R, and cable reactance must be ≥ 0. Conductor temperature must be between −50 °C and 250 °C.",
    ],
  },
} as const satisfies Record<ToolSlug, ToolAssumptions>;

export type ToolAssumptionsSlug = keyof typeof toolAssumptions;

export function getToolAssumptions(slug: string): ToolAssumptions | undefined {
  if (Object.prototype.hasOwnProperty.call(toolAssumptions, slug)) {
    return toolAssumptions[slug as ToolAssumptionsSlug];
  }
  return undefined;
}
