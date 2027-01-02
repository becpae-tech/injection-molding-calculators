"""Metric injection molding estimates. The formula version follows the JS SDK."""
import math
import re
from decimal import Decimal
from fractions import Fraction

__version__ = "0.9.13"
VERSION = "1.0.0"
NUMBER = re.compile(r"-?(?:[0-9]{1,12}(?:\.[0-9]{0,12})?|\.[0-9]{1,12})")
LIMITS = {
    "C01": "Whole shots and straight-line tooling allocation. Excludes taxes and freight.",
    "C04": "Use cavity pressure and count projected areas once. Verify press suitability.",
    "C05": "Include each cost once. No supplier pricing is inferred.",
    "C07": "Gross mass, no regrind credit. Expected good parts are statistical.",
    "C08": "Only compare constant-price quotes within a common delivery scope.",
    "C09": "Constant surface temperatures. Cooling starts at end of fill. Deduct hold once.",
    "C10": "Enter supplier minimum per side. Depth and offsets share one unit.",
    "C11": "Solid stock. Optional USD price excludes freight.",
    "C13": "Angle measured from opening axis. Check loads separately.",
    "C14": "Check both margins and confirm clearance in 3D.",
    "C15": "Equal gate flow. Verify a grade-specific shear limit.",
    "C16": "Water at 1 kg/L. Count latent heat once. Verify pressure losses and clearance.",
    "C02": "Use net solid volume. The block assumes no holes or internal cavities.",
    "C03": "Linear shrinkage uses the cavity dimension as its denominator.",
    "C06": "Cooling starts after hold. Overlap applies only to recovery and cooling.",
    "C12": "OEE includes quality. Setup is counted once. Workdays exclude transport.",
}


def _number(value):
    if isinstance(value, float) and math.isfinite(value):
        value = format(Decimal(str(value)), "f")
    if type(value) not in (int, str) or not NUMBER.fullmatch(str(value).strip()):
        raise ValueError
    return Fraction(str(value).strip())


def _center_ratio(fo):
    """Mid-plane Fourier series using full wall thickness."""
    if fo < .0002:
        return 1.
    total = 0.
    for k in range(1, 152, 2):
        term = math.exp(-k*k*math.pi*math.pi*fo)
        if term < 1e-15:
            break
        total += term * (1 if k % 4 == 1 else -1) / k
    return min(1., max(0., total*4/math.pi))


def calculate(tool, data, *, version=VERSION):
    """Return numeric results and units or keyed validation errors. No partial results."""
    errors, results, units = {}, {}, {}
    model = LIMITS.get(tool) if isinstance(tool, str) else None
    out = dict(id=tool, version=version, valid=False, errors=errors, results=results,
               units=units, warnings=[], assumptions=model)
    if version != VERSION or model is None or not isinstance(data, dict):
        errors["version"] = "Unsupported formula or inputs"
        return out
    engineering = tool >= "C09"
    mode = data.get("mode")
    if data.get("units", "metric") != "metric" and (engineering or data.get("units")):
        errors["units"] = "Expected metric units"
    if (engineering and data.get("currency", "USD") != "USD") or (
            not engineering and (data.get("currency") or "USD") not in ("CNY", "USD", "EUR")):
        errors["currency"] = "Invalid currency"

    def value(key, low=0, high=None, *, positive=False, count=False, raw=...):
        try:
            x = _number(data.get(key) if raw is ... else raw)
            if x < Fraction(str(low)) or x >= 10**12 or (high is not None and x > high):
                raise ValueError
            if positive and not x:
                raise ValueError
            if count and (x.denominator != 1 or not 1 <= x <= 10**9):
                raise ValueError
            return x
        except ValueError:
            errors[key] = "Check number and range" if not count else "Check integer and range"
            return Fraction(1)

    def put(key, result, unit):
        results[key] = float(result)
        units[key] = unit

    def dimension(key):
        return float(value(key, 1e-6, 1e8))

    money = data.get("currency") or "USD"

    def cost(key, amount, per_part=False):
        put(key, amount, money + ("/part" if per_part else ""))

    if tool in ("C01", "C07"):
        qty = value("q", count=True)
        n = value("n", count=True)
        runner, purge = value("r"), value("z")
        shot = n * value("w", positive=True) + runner
        yield_rate = 1 - value("b", high=Fraction("99.999999999999")) / 100
        cycles = math.ceil(qty / (n * yield_rate))
        made = cycles * n
        if made > 2**53 - 1:
            errors["b"] = "Reduce quantity or reject rate"
        kg = cycles * shot / 1000 + purge
        put("kg", kg, "kg")
        put("shot", shot, "g")
        put("cycles", cycles, "")
        put("made", made, "")
        put("good", made * yield_rate, "")
        put("surplus", made * yield_rate - qty, "")
        put("runner", cycles * runner / 1000, "kg")
        put("purge", purge, "kg")
        if tool == "C01":
            hours = cycles * value("t", positive=True) / 3600
            resin, machine = kg * value("price"), hours * value("rate")
            setup, finish = value("setup"), qty * value("post")
            mold, life = value("mold"), value("life", count=True)
            if life < qty:
                errors["life"] = "Lifetime volume must cover the order"
            batch = resin + machine + setup + finish
            allocation = mold / life
            unit = batch / qty + allocation
            put("hours", hours, "h")
            cost("resin", resin)
            cost("machine", machine)
            cost("setup", setup)
            cost("finish", finish)
            cost("batch", batch)
            cost("net", batch / qty, True)
            cost("allocation", allocation, True)
            cost("unit", unit, True)
            cost("amortized", unit * qty)
            cost("cash", batch + mold)

    elif tool == "C04":
        if "mode" in data and mode not in ("part", "total"):
            errors["mode"] = "Choose part or total"
        area = value("a", positive=True)
        if mode != "total":
            area = area * value("n", count=True) + value("r")
        base = area * value("p", positive=True) / 1000
        force = base * value("k", 1)
        put("kn", force, "kN")
        put("area", area, "mm²")
        put("base", base, "kN")
        put("tf", force / Fraction("9.80665"), "tf")
        put("short", force / Fraction("8.896443230521"), "tonf")

    elif tool == "C05":
        subtotal = Fraction(0)
        for key in ("steel", "parts", "trial", "other"):
            item = value(key)
            cost(key, item)
            subtotal += item
        jobs = data.get("jobs")
        if not isinstance(jobs, (list, tuple)) or len(jobs) > 20:
            errors["jobs"] = "Supply up to 20 rows"
        else:
            for i, row in enumerate(jobs):
                if not isinstance(row, (list, tuple)) or len(row) != 2:
                    errors["jobs"] = "Supply hours and rate"
                    continue
                line = value(f"hours{i}", raw=row[0]) * value(f"fee{i}", raw=row[1])
                if f"hours{i}" in errors or f"fee{i}" in errors:
                    errors["jobs"] = "Check job hours and rates"
                subtotal += line
                cost(f"job{i}", line)
        if not subtotal:
            errors["steel"] = "Include at least one positive cost"
        contingency = subtotal * value("reserve") / 100
        cost("subtotal", subtotal)
        cost("contingency", contingency)
        cost("total", subtotal + contingency)

    elif tool == "C08":
        qty = value("q", count=True)
        low = value("min", count=True) if "min" in data else 1
        high = value("max", count=True) if "max" in data else 10**9
        if not low <= qty <= high:
            errors["q"] = "Outside common quote range"
        if data.get("comparable") is False or (data.get("currencyB") or money) != money:
            errors["comparable"] = "Match currency and scope"

        def quote(key):
            row = data.get(key)
            if not isinstance(row, (list, tuple)) or len(row) != 2:
                errors[key] = "Two costs required"
            row = list(row) if isinstance(row, (list, tuple)) else []
            fixed, variable = (row + [None, None])[:2]
            return value(key.lower()+"f", raw=fixed), value(key.lower()+"v", raw=variable)

        af, av = quote("A")
        bf, bv = quote("B")
        a, b = af + av * qty, bf + bv * qty
        cost("totalA", a)
        cost("totalB", b)
        cost("delta", b - a)
        warnings = out["warnings"]
        warnings.append("Equal at this quantity." if a == b else
                        ("A" if a < b else "B") + " costs less at this quantity.")
        cross = (bf - af) / (av - bv) if av != bv else None
        results["cross"] = None
        if (cross and cross > 0 and ("min" not in data or cross >= low)
                and ("max" not in data or cross <= high)):
            put("cross", cross, "parts")
            before, after = ("A", "B") if av > bv else ("B", "A")
            tie = f" Equal at {cross} parts." if cross.denominator == 1 else ""
            warnings.append(f"{before} lower before intersection. {after} lower after." + tie)
            first = math.floor(cross) + 1
            if first <= high:
                put("first", first, "parts")
        elif av == bv:
            warnings.append("Identical cost lines." if a == b else "Parallel costs. No tie.")
        else:
            warnings.append("No positive intersection in the valid range.")

    elif tool == "C02":
        if data.get("mode", "volume") == "block":
            volume = math.prod(value(k, positive=True) for k in "LWH") / 1000
        else:
            if "mode" in data and mode != "volume":
                errors["mode"] = "Choose volume or block"
            volume = value("v", positive=True)
        density = value("d", positive=True)
        ounce = Fraction("28.349523125")
        put("g", volume * density, "g")
        put("oz", volume * density / ounce, "oz")
        put("volume", volume, "cm³")
        if data.get("d2") not in (None, ""):
            upper = value("d2", positive=True)
            if upper < density:
                errors["d2"] = "Upper density below lower density"
            put("high", volume * upper, "g")
            put("highOz", volume * upper / ounce, "oz")
    elif tool == "C03":
        x = value("x", positive=True)
        if mode == "measure":
            y = value("y", positive=True)
            put("pct", (x - y) * 100 / x, "%")
            if y > x:
                out["warnings"].append("Expansion detected. Check measurement and conditioning.")
        else:
            if mode not in ("part", "cavity"):
                errors["mode"] = "Choose cavity, part or measure"
            keys = ["s"] if data.get("s2") in (None, "") else ["s", "s2"]
            rates = [value(k, high=Fraction("99.999999999999")) for k in keys]
            if rates[-1] < rates[0]:
                errors["s2"] = "Upper shrinkage below lower shrinkage"
            factors = [1 - rate / 100 for rate in rates]
            lengths = [x * f if mode == "part" else x / f for f in factors]
            put("mm", min(lengths), "mm")
            if len(keys) == 2:
                put("high", max(lengths), "mm")
    elif tool == "C06":
        if mode == "measured":
            seconds = value("t", positive=True)
        else:
            if "mode" in data and mode != "stages":
                errors["mode"] = "Choose stages or measured"
            if type(data.get("overlap")) is not bool:
                errors["overlap"] = "Use a boolean"
            c, u = value("c"), value("u")
            seconds = value("f", positive=True) + value("h") + value("o")
            seconds += max(c, u) if data.get("overlap") else c + u
        put("sec", seconds, "s")
        put("hour", value("n", count=True) * 3600 / seconds, "parts/h")
    elif tool == "C09":
        wall, alpha = value("wall", .5, 10), value("alpha", .001, 5)
        melt, mold, eject = (float(value(k, -100, 600)) for k in ("melt", "mold", "eject"))
        hold = float(value("hold", 0, 600))
        if errors:
            return out
        if eject - mold < .01 or melt - eject < .01:
            errors["eject"] = "Require mold < eject < melt with at least 0.01 °C separation"
            return out
        goal = (eject - mold) / (melt - mold)
        lo, hi = 0., 4.
        for _ in range(56):
            mid = (lo + hi) / 2
            if _center_ratio(mid) > goal:
                lo = mid
            else:
                hi = mid
        seconds = hi * float(wall) * float(wall) / float(alpha)
        put("seconds", seconds, "s")
        put("remaining", max(0, seconds - hold), "s")
        put("fourier", hi, "")

    elif tool == "C10":
        depth = dimension("depth")
        unit = data.get("unit")
        if unit not in ("mm", "in"):
            errors["unit"] = "Choose mm or in"
        minimum = max(value("base", 0, 70), value("textureMin", 0, 70))
        offset = depth * math.tan(math.radians(minimum))
        put("minimum", minimum, "°")
        put("offset", offset, unit)
        put("both", 2 * offset, unit)
        put("margin", value("angle", 0, 70) - minimum, "°")

    elif tool == "C11":
        l, w, h, density = map(dimension, ("l", "w", "h", "density"))
        allowance = 2 * float(value("extra", 0, 1e8))
        blocks = int(value("blocks", count=True))
        kg = blocks * density * (l + allowance) * (w + allowance) * (h + allowance) / 1e6
        put("kg", kg, "kg")
        put("net", blocks * density * l * w * h / 1e6, "kg")
        if "price" in data and data["price"] != "":
            put("cost", kg * float(value("price", 0, 1e8)), "USD")

    elif tool in ("C13", "C14"):
        travel = dimension("under") + float(value("clear", 0, 1e8))
        if tool == "C13":
            angle = value("angle", .1, 75)
            opening = travel / math.tan(math.radians(angle))
            put("travel", travel, "mm")
            put("opening", opening, "mm")
            put("pin", math.hypot(travel, opening) + float(value("seat", 0, 1e8)), "mm")
            put("margin", dimension("open") - opening, "mm")
        else:
            stroke = dimension("stroke")
            distance = stroke * math.tan(math.radians(value("angle", 0, 70)))
            put("minimum", math.degrees(math.atan(travel / stroke)), "°")
            put("travel", distance, "mm")
            put("spaceLeft", dimension("space") - distance, "mm")
            put("margin", distance - travel, "mm")

    elif tool == "C15":
        shape = data.get("shape")
        if shape not in ("edge", "pin", "tunnel"):
            errors["shape"] = "Choose edge, pin or tunnel"
        wall, g, rho, fill, limit = map(dimension, ("wall", "g", "rho", "fill", "limit"))
        q = g * 1000 / rho / fill / int(value("gates", count=True))
        size = wall * float(value("fraction", .1, 100)) / 100
        if shape == "edge":
            width = max(size, 6 * q / limit / size**2)
            shear = 6 * q / width / size**2
        else:
            size = max(size, (32 * q / math.pi / limit)**(1/3))
            width = size
            shear = 32 * q / math.pi / size**3
        put("size", size, "mm")
        put("width", width, "mm")
        put("flow", q / 1000, "cm³/s")
        put("shear", shear, "1/s")
        put("margin", wall - size, "mm")

    elif tool == "C16":
        rate, cp, drop, rise = map(dimension, ("rate", "cp", "drop", "rise"))
        d, speed, span, pitch, edge = map(dimension, ("d", "speed", "span", "pitch", "edge"))
        latent = float(value("latent", 0, 1e8))
        if errors:
            return out
        if pitch <= d:
            errors["pitch"] = "Pitch must exceed bore diameter"
        if edge <= d / 2:
            errors["edge"] = "Edge distance must exceed bore radius"
        kw = rate * (cp * drop + latent) / 3600
        flow = kw * 60 / 4.184 / rise
        circuits = max(1, math.ceil(flow / 60000 / (math.pi * (d / 2000)**2 * speed)))
        positions = max(0, 1 + math.floor((span - 2 * edge) / pitch))
        put("kw", kw, "kW")
        put("flow", flow, "L/min")
        put("circuits", circuits, "")
        put("btu", kw * 3412.142, "BTU/h")
        put("positions", positions, "")
        put("margin", positions - circuits, "")

    elif tool == "C12":
        qty, n = value("qty", count=True), value("n", high=512, count=True)
        shifts = value("shifts", high=24, count=True)
        cycle = float(value("cycle", 1e-6, 1e8))
        oee = float(value("oee", 1e-7, 100))
        hours = float(value("hours", 0.01, 24))
        setup = float(value("setup", 0, 1e8))
        if errors:
            return out
        daily_hours = hours * int(shifts)
        if daily_hours > 24:
            errors["shifts"] = "Daily hours exceed 24"
        hourly = int(n) * 3600 / cycle * oee / 100
        total = setup + math.ceil(qty / n) * cycle / 36 / oee
        put("hour", hourly, "parts/h")
        put("daily", hourly * daily_hours, "parts")
        put("days", math.ceil(total / daily_hours), "")
        put("minutes", hourly / 60, "parts/min")
        put("shift", hourly * hours, "parts")
        put("totalHours", total, "h")
    if engineering and not errors:
        if results.get("margin", 0) < 0 or results.get("spaceLeft", 0) < 0:
            out["warnings"].append("Negative design margin")
        if any(abs(v) > 2**53 - 1 for v in results.values()):
            errors["range"] = "Result outside numeric range"
    if errors:
        results.clear()
        units.clear()
        out["warnings"].clear()
    out["valid"] = not errors
    return out


def part_cost(data):
    return calculate("C01", data)


def part_weight(data):
    return calculate("C02", data)


def mold_shrinkage(data):
    return calculate("C03", data)


def clamping_force(data):
    return calculate("C04", data)


def mold_cost(data):
    return calculate("C05", data)


def cycle_time(data):
    return calculate("C06", data)


def resin_consumption(data):
    return calculate("C07", data)


def compare_quotes(data):
    return calculate("C08", data)


def cooling_time(data):
    return calculate("C09", data)


def draft_angle(data):
    return calculate("C10", data)


def steel_blank_cost(data):
    return calculate("C11", data)


def production_output(data):
    return calculate("C12", data)


def slider_stroke(data):
    return calculate("C13", data)


def lifter_stroke(data):
    return calculate("C14", data)


def gate_size(data):
    return calculate("C15", data)


def cooling_circuit(data):
    return calculate("C16", data)
