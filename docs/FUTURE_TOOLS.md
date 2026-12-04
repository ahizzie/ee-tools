# Future tools (backlog)

Ideas that are **not** in scope until you explicitly start one. Live calculators are on the home page; this file is only what remains.

## Shipped MVP: Cable CCC (AS/NZS 3008)

`cable-ccc-asnzs` — fail-closed lookup of tabulated current-carrying capacity. See `docs/ASNZS_CABLE_CCC.md`.

- AS/NZS 3000 is the installation / selection obligation; **AS/NZS 3008.1.1** holds the CCC tables.
- Shipped without ampacity numbers (copyright). Load licensed cells with `tableId` / `columnId`.
- Distinct from the IEC voltage-drop calculator (resistivity + optional reactance only) and from the adiabatic short-circuit CSA tool. Voltage drop has a soft CTA into this lookup.

## Still deferred from this CCC MVP

- Fuller AS/NZS 3008 derating matrix (ambient, grouping, soil, burial depth) once factor tables can be loaded with citations
- AS/NZS 3008.1.2 (typical New Zealand conditions)
- AS/NZS 3008.1.1:2025 table identifiers / DC appendix
- Single-core, buried, V-75, and other installation columns
- Full AS/NZS 3000 voltage-drop / earth-loop / max-demand suite

## Deferred from later epics

Tracked here so the backlog matches the product:

- Protection-curve depth (CT ratio on the TCC, extra characteristics, manufacturer fuse files)

## Shipped in the search / mobile layout work

- Home search filtering of tool cards (header query uses `searchTools` and filters the home grid plus sidebar)
- Narrow-viewport polish (~390px): stacked form columns, header/search shrink, mobile nav overlay

## Shipped in the share / copy / examples work

- Shareable URLs for calculator state (`docs/SHARE_URLS.md`)
- Copy results / copy link (toolbar next to Print)
- Worked-example presets (“load example”)

## Already live (do not re-add)

- 3-phase amps ↔ kW — `amps-kw` (replaces Ohm’s law; `/tools/ohms-law` redirects here). Still overlaps the fuller 3-phase power tool.
- 3-phase power & current — `three-phase`
- AC voltage drop (simplified IEC resistivity + optional reactance) — `voltage-drop`
- Cable CCC (AS/NZS 3008) — `cable-ccc-asnzs` (MVP lookup; licensed tables not embedded)
- Adiabatic short-circuit CSA — `adiabatic`
- IDMT protection curves (IEC 60255-151, optional generic fuse overlays) — `protection-curves`
- Protection CT ALF — `protection-ct-alf`
- Metering CT burden — `metering-ct-burden`
- DC / substation tripping-battery sizing — `battery-sizing`
- LV transformer fault current (infinite bus, %Z, X/R, series cable) — `lv-fault-current`
