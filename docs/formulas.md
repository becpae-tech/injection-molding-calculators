# Calculation reference

Version 0.3.1 uses formula revision 1.0.0. All eight models await independent engineering review. These are the equations implemented by this package. Example prices, densities, pressures and process times are illustrative.

## Inputs and output

Call `calculate(id, VERSION, input)` with a plain object. Use the units below, decimal numbers or strings with a dot, and percentage points (2 means 2%). Use integers for counts. Set `currency` to USD (default), EUR or CNY. The engine does no currency exchange. Numeric input accepts up to 12 digits either side of the decimal point. Use plain decimal strings for very small values. Pass percentages below 100 for rejection and shrinkage.

A successful result contains numeric `results`, ordered `steps` with labels and formatted units, and `warnings`. Always check `valid` before using them. The engine uses rational arithmetic internally. Display precision does not imply measurement accuracy. [Examples for every ID](../tests/vectors.mjs) include invalid inputs.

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
