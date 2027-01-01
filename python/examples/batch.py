"""Run the bundled three-order example after installing the wheel."""
from pathlib import Path
from sujiao_orders import main

if __name__ == "__main__":
    raise SystemExit(main([str(Path(__file__).with_name("orders.csv"))]))
