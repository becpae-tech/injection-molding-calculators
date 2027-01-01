"""Metric injection molding estimates. The formula version follows the JS SDK."""
import math
import re
from decimal import Decimal
from fractions import Fraction

__version__ = "0.8.0"
VERSION = "1.0.0"
NUMBER = re.compile(r"-?(?:[0-9]{1,12}(?:\.[0-9]{0,12})?|\.[0-9]{1,12})")
LIMITS = {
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


def calculate(tool, data, *, version=VERSION):
    """Return numeric results and units or keyed validation errors. No partial results."""
    errors, results, units = {}, {}, {}
    model = LIMITS.get(tool) if isinstance(tool, str) else None
    out = dict(id=tool, version=version, valid=False, errors=errors, results=results,
               units=units, warnings=[], assumptions=model)
    if version != VERSION or model is None or not isinstance(data, dict):
        errors["version"] = "Unsupported formula or inputs"
        return out
    mode = data.get("mode")
    if data.get("units", "metric") != "metric" and (tool == "C12" or data.get("units")):
        errors["units"] = "Expected metric units"
    if (tool == "C12" and data.get("currency", "USD") != "USD") or (
            tool != "C12" and (data.get("currency") or "USD") not in ("CNY", "USD", "EUR")):
        errors["currency"] = "Invalid currency"

    def value(key, low=0, high=None, *, positive=False, count=False):
        try:
            x = _number(data.get(key))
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

    if tool == "C02":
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
    else:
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
        if any(abs(v) > 2**53 - 1 for v in results.values()):
            errors["range"] = "Result outside numeric range"
    if errors:
        results.clear()
        units.clear()
    out["valid"] = not errors
    return out


def part_weight(data):
    return calculate("C02", data)


def mold_shrinkage(data):
    return calculate("C03", data)


def cycle_time(data):
    return calculate("C06", data)


def production_output(data):
    return calculate("C12", data)
