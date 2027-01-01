# Calculation reference

Formula revision 1.0.0 applies to this release. All sixteen models await independent engineering review. These are the equations implemented by this package. Example prices, densities, pressures and process times are illustrative.

## Inputs and output

Call `calculate(id, VERSION, input)` with a plain object. Use the units below, decimal numbers or strings with a dot, and percentage points (2 means 2%). Use integers for counts. For C01–C08 set `currency` to USD (default), EUR or CNY. The engine does no currency exchange. Numeric input accepts up to 12 digits either side of the decimal point. Use plain decimal strings for very small values. Pass percentages below 100 for rejection and shrinkage.

A successful result contains numeric `results`, ordered `steps` with labels and formatted units, and `warnings`. Always check `valid` before using them. C01–C08 use rational arithmetic. C09–C16 use floating-point calculations. Display precision does not imply measurement accuracy. [Core examples](../tests/vectors.mjs) and [engineering cases](../tests/engineering.test.mjs) include invalid inputs.

## C01 · Part cost

Start with the six C07 inputs. Supply `t` seconds per shot, `price` per kg, `rate` per machine hour, `setup` for the batch, `post` per delivered part, `mold` investment and `life` planned good parts. The lifetime must cover the order.

- Machine hours = cycles × t / 3600.
- Production batch = kg × price + hours × rate + setup + q × post.
- Amortized unit cost = batch / q + mold / life.
- First-batch cash = batch + mold.

Example C01-01 gives 727.13 production cost, 1.05713 amortized per part and 10,627.13 upfront. Avoid counting labor or power twice. Add any freight, tax, overhead or profit outside this example.

## C02 · Net plastic weight

In volume mode, `g = v × d`. Net volume v is in cm³ and solid density d in g/cm³. Optional d2 gives an upper bound. With `mode: 'block'`, use L, W and H in mm instead of v. The solid volume is L × W × H / 1000. Hollow parts require net volume excluding inserts and voids. Example C02-01 gives 50 × 1.04 = 52 g.

## C03 · Linear shrinkage

Use x and y in mm. In cavity mode x is the finished dimension, in part or measure mode x is the cavity dimension.

| mode | Result |
|---|---|
| cavity | mm = x / (1 − s/100) |
| part | mm = x × (1 − s/100) |
| measure | pct = 100 × (x − y) / x, where y is measured part length |

Optional s2 bounds the rate above s in the first two modes. The engine returns the smaller dimension in mm and the larger in high. A 99 mm target at 1% implies 100 mm. Confirm resin grade, direction, conditioning and actual molding trials before steel cutting.

## C04 · Clamping force

Enter part projection a in mm² per cavity, cavity count n, total runner projection r in mm², average cavity pressure p in MPa and margin multiplier k ≥ 1. In total mode a already includes all cavities and runners.

`area = n × a + r` in part mode. `base = area × p / 1000` in kN, then `kn = base × k`. At 16,500 mm² and 40 MPa the base is 660 kN. A multiplier of 1.1 gives 726 kN. Never substitute hydraulic pressure. Check load distribution and press fit separately.

## C05 · Tooling budget

Enter steel (including mold base), purchased parts, trial and other costs, jobs as up to 20 [hours, hourly rate] pairs and reserve as a percentage. Sum the four costs and every hours × rate line. Multiply by (1 + reserve / 100). An illustrative subtotal of 9,000 with 10% reserve gives 9,900. No live supplier pricing is included.

## C06 · Cycle and theoretical output

Supply seconds for close and fill f, hold h, remaining cooling c, screw recovery u and other serial time o, including opening and ejection. Enter parts per shot n and a Boolean overlap.

- Shared start → f + h + max(c, u) + o.
- Sequential stages → f + h + c + u + o.
- For partial overlap use `mode: 'measured'` with total seconds t and n.

For f=4, h=6, c=15, u=8 and o=5 the two schedules give 30 s and 38 s. Theoretical output is 3600 × n / seconds. Excludes losses. Cooling time is an input.

## C07 · Material consumption

Enter q good parts, n parts per shot, w net part mass (g), r cold runner per shot (g), b expected reject percent, z purge (kg).

- cycles = ceil(q / (n × (1 − b / 100))).
- shot = n × w + r.
- kg = cycles × shot / 1000 + z.

C07-01 gives 511 shots of 110 g plus 1 kg purge. Regrind is excluded. Expected yield does not guarantee delivery. Confirm rated shot capacity separately.

## C08 · Two comparable quotes

Use q delivered parts, A and B each as [fixed charge, per-part charge]. Supply common min and max quantities for the interval where both prices hold. Use identical currency, shipping and quality terms. Set comparable to false if scope differs.

Each total equals fixed + q × rate. delta = totalB − totalA. The intersection is (fixedB − fixedA) / (rateA − rateB). The example [6000,1.2] and [9000,0.8] ties at 7,500 units. Parallel lines have no unique crossing. A null cross can also mean no positive intersection within supplied bounds. Recalculate for each tier.

## Engineering screens

The units below form part of the input contract. Cases are synthetic. Check material, machine and tool data independently.

### C09 · Cooling time
For a flat wall h in mm, both surfaces stay at the mold temperature. The center temperature ratio is 4/π times the alternating sum of exp(−k²π²Fo)/k over odd k starting at 1. Bisect for the ratio (eject − mold)/(melt − mold) in °C. Time from end of fill is Fo × h² / α with α in mm²/s. Subtract hold in seconds once, with a floor at zero, before passing remaining cooling to C06. Constant diffusivity excludes latent heat, contact resistance and 3D corners. At the preset, 11.900003 s becomes 9.400003 s after hold.

### C10 · Draft
Use the larger of drawing and supplier minima in degrees. Single-side offset is draw depth times the tangent of that angle. Double it for opposing faces. A 10 mm draw at 45° gives 10 mm per side. Texture minima must come from the finish supplier.

### C11 · Blank mass
For solid blocks multiply each dimension plus twice the allowance, multiply by count and density in g/cm³ and divide by 10⁶ for kg. A 100 mm cube at 7.8 g/cm³ gives 7.8 kg. Omitting the USD/kg price suppresses cost. Scrap credits and freight are excluded.

### C12 · Effective output
Hourly output equals 3600 × cavities × (OEE/100) / cycle seconds. At 100% OEE, two cavities and 30 s give 240 parts/h. For the order, round shots up, divide their duration by OEE, add setup hours once and round days up. OEE includes quality. This gives operating days, excluding shipping and calendar shutdowns.

### C13 · Slider
Travel is undercut plus clearance. Divide by tan(angle from opening axis) for opening, or sin(angle) for engaged length. Add seat length for total pin length. At 30°, 7 mm travel requires 14 mm engaged. Check bearing loads, locks and wear independently.

### C14 · Lifter
Multiply ejector stroke by tan(angle from ejector axis) for lateral travel. Check excess over required release and unused space separately. At 45°, a 10 mm stroke moves 10 mm sideways. The two margins are a straight-line check only.

### C15 · Gate
Flow Q in mm³/s equals mass in g × 1000 / melt density in g/cm³ / fill seconds / gates. Minimum depth is wall × fraction / 100. Edge width is at least the depth and 6Q/(limit × depth²). Pin and tunnel diameters are at least the minimum depth and the cube root of 32Q/(π × limit). The limit in 1/s is grade-specific. At 10 cm³/s through a 1 mm edge gate and 30000/s, width is 2 mm. Equal flow and apparent shear are screening assumptions. Confirm land, rheology and filling balance.

### C16 · Cooling circuit
Rate in kg/h times (cp in kJ/(kg·K) × drop in K + extra latent heat in kJ/kg) divided by 3600 gives kW. For water at 1 kg/L, multiply kW by 60 and divide by 4.184 and water rise in K for L/min. At 36 kg/h and 100 kJ/kg the load is 1 kW. Round up parallel bores using cross section and velocity in m/s. Check pitch and edge spacing against span. The model excludes pump head and internal obstructions.
