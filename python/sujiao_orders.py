"""Screen a UTF-8 CSV of production orders. Each row is an independent job."""
import argparse
import csv
import sys
from pathlib import Path

from sujiao_molding import production_output

FIELDS = ("order", "qty", "n", "cycle", "oee", "hours", "shifts", "setup")


def schedule(source, output):
    """Write a result for every order and return the number of rejected rows."""
    rows = csv.DictReader(source, strict=True)
    headers = rows.fieldnames or []
    if sorted(headers) != sorted(FIELDS):
        raise ValueError("Expected one column each for " + ", ".join(FIELDS))
    writer = csv.writer(output, lineterminator="\r\n")
    writer.writerow(["order", "parts_per_hour", "parts_per_day", "workdays", "errors"])
    rejected = 0
    for row in rows:
        label = (row["order"] or "").strip()
        result = production_output(row)
        errors = list(result["errors"])
        if None in row:
            errors.append("columns")
        if not label or label.startswith(("=", "-", "+", "@")) or any(c in label for c in "\r\n\t"):
            errors.append("order")
            label = f"Row {rows.line_num}"
        if errors:
            rejected += 1
            writer.writerow([label, "", "", "", "|".join(errors)])
        else:
            data = result["results"]
            writer.writerow([label, data["hour"], data["daily"], int(data["days"]), ""])
    return rejected


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("orders", type=Path, help="input CSV with metric units")
    parser.add_argument("-o", "--output", type=Path, help="new result file, defaults to stdout")
    args = parser.parse_args(argv)
    try:
        with args.orders.open(encoding="utf-8-sig", newline="") as source:
            if args.output:
                with args.output.open("x", encoding="utf-8-sig", newline="") as dest:
                    rejected = schedule(source, dest)
            else:
                if hasattr(sys.stdout, "reconfigure"):
                    sys.stdout.reconfigure(encoding="utf-8", newline="")
                rejected = schedule(source, sys.stdout)
    except (OSError, ValueError, csv.Error) as exc:
        parser.error(str(exc))
    if rejected:
        print(f"{rejected} invalid order(s). See errors column.", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
