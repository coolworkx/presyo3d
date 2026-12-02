# Presyo3D: costing formula & data decisions (Dec 2026)

Live app: https://coolworkx.github.io/presyo3d/ (GitHub Pages, repo coolworkx/presyo3d)
Privacy policy: https://coolworkx.github.io/presyo3d/privacy.html (also in-app: Settings → Privacy policy, or #privacy)

## Formula
- material = Σ grams × spool price ÷ spool grams
- electricity = W ÷ 1000 × hours × ₱/kWh (or fixed ₱/hr × hours)
- printer wear = printer price ÷ lifespan hours × hours
- labor = rate × hands-on hours
- core = material + electricity + wear + labor
- failure = core × failure %
- markup = (core + failure) × markup % (default), or core × markup % (option in Settings)
- extras (packaging, 2 accessories, paint, adhesives, shipping, 3D modeling) are added at cost with no margin
- unit price is rounded up to ₱1/₱5/₱10; total = unit × qty
- Checked against two reference samples during development (₱249.45 and ₱827 results).

## Defaults
- Electricity ₱15.06/kWh (Meralco typical household, Oct 2026)
- Labor ₱100/hr, failure 5%, markup 30%, round up to ₱5

## App views
- Internal costing: all input cards, cost/profit in header, full breakdown.
- Client view: hides every input card, cost, margin and profit; shows a Quotation card (item, client, qty, material, weight, print time, printing price, extras, total). Copy always sends the client version.

## Printer data (rebuilt Dec 1, 2026)
41 printer versions, 6 brands. watts used = measured, else manufacturer average, else rated maximum.

Prices (PH retail):
- Bambu Lab + Flashforge: Puzzlebox 3D (official Bambu Lab PH distributor), puzzlebox3d.com
- Creality, Anycubic, Elegoo, Snapmaker: Makerlab PH, makerlab.ph / makerlab-electronics.com

Power, Bambu Lab (owner's choice: use Bambu's own published averages for all Bambu models):
- wiki.bambulab.com/en/general/power-consumption: A1 mini 80 W, A1 95 W, P1S 105 W, X1C 105 W, H2D 197 W (PLA average)
- P2S FAQ: 200 W steady-state PLA @220 V; H2S FAQ: 200 W PLA printing
- Spec sheets: H2C 200 W typical (single nozzle PLA), X2D 250 W steady-state PLA @220 V
- A2L: no average published, still uses rated 1000 W
- Rated max @220 V shown for the "Use rated" switch: A1 mini 150, A1 1300, P2S 1200, X1C 1000, X2D 1600, H2S 1800, H2D 2200, H2C 1800 (P1S rating not confirmed, left blank)

Power, other brands:
- Measured averages (DrShiela 3D Prints readings, kept as numbers only): Creality Hi Combo 129 W, K2 Pro / Combo 183 W
- Rated max at 220 V (still too high, to replace with measured data): Creality Ender-3 V3 SE/KE 350, K1C 350, K1 Max 1000, K2 1350, K2 Plus 1200, SparkX i7 700; Anycubic Kobra X 1450, Kobra S1 1500, S1 Max 2200; Elegoo Centauri Carbon 1100; Flashforge AD5M 350; Snapmaker U1 1150; Bambu A2L 1000

Lifespan: own estimate by class (5,000 h entry, 6,000 h mid, 8,000 h premium).
