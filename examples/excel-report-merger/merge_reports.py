"""Merge every monthly Excel report in a folder into one summary workbook.

Usage:  python merge_reports.py <folder> [--out summary.xlsx]

Each input workbook needs a header row with: Date, Product, Quantity, Amount.
The script reads every .xlsx in the folder, stacks the rows, adds a month column,
and writes three sheets: All rows, By product, By month (with totals).
"""
import argparse
import sys
from pathlib import Path

import pandas as pd

REQUIRED = ["Date", "Product", "Quantity", "Amount"]


def read_reports(folder: Path) -> pd.DataFrame:
    frames, problems = [], []
    for path in sorted(folder.glob("*.xlsx")):
        if path.name.startswith(("~$", "summary")):
            continue  # Excel lock files and our own output
        df = pd.read_excel(path)
        missing = [c for c in REQUIRED if c not in df.columns]
        if missing:
            problems.append(f"{path.name}: missing column(s) {', '.join(missing)}")
            continue
        df = df[REQUIRED].dropna(how="all").copy()
        df["Source"] = path.name
        frames.append(df)
    if problems:
        print("Skipped files:\n  " + "\n  ".join(problems), file=sys.stderr)
    if not frames:
        raise SystemExit("No usable .xlsx files found.")
    data = pd.concat(frames, ignore_index=True)
    data["Date"] = pd.to_datetime(data["Date"], errors="coerce")
    data = data.dropna(subset=["Date"])
    data["Month"] = data["Date"].dt.strftime("%Y-%m")
    return data


def summarise(data: pd.DataFrame):
    by_product = (data.groupby("Product")[["Quantity", "Amount"]].sum()
                  .sort_values("Amount", ascending=False))
    by_month = data.groupby("Month")[["Quantity", "Amount"]].sum()
    by_product.loc["Total"] = by_product.sum()
    by_month.loc["Total"] = by_month.sum()
    return by_product, by_month


def write_workbook(out: Path, data, by_product, by_month) -> None:
    with pd.ExcelWriter(out, engine="openpyxl") as xl:
        data.to_excel(xl, sheet_name="All rows", index=False)
        by_product.to_excel(xl, sheet_name="By product")
        by_month.to_excel(xl, sheet_name="By month")
        for ws in xl.book.worksheets:
            ws.freeze_panes = "A2"
            for col in ws.columns:
                width = max(len(str(c.value)) if c.value is not None else 0 for c in col)
                ws.column_dimensions[col[0].column_letter].width = min(width + 3, 40)


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("folder", type=Path)
    parser.add_argument("--out", type=Path, default=None)
    args = parser.parse_args()
    out = args.out or args.folder / "summary.xlsx"
    data = read_reports(args.folder)
    by_product, by_month = summarise(data)
    write_workbook(out, data, by_product, by_month)
    print(f"{data['Source'].nunique()} files, {len(data)} rows -> {out}")


if __name__ == "__main__":
    main()
