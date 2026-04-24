import json
import sys
from openpyxl import load_workbook

sys.stdout.reconfigure(encoding="utf-8")

FILES = [
    r"C:\Users\MyComputer\Downloads\Jetti Eastbound Sample DSR.xlsx",
    r"C:\Users\MyComputer\Downloads\Jetti Carmen Sample DSR.xlsx",
    r"C:\Users\MyComputer\Downloads\Jetti Masterson Sample DSR.xlsx",
]


for path in FILES:
    wb = load_workbook(path, data_only=False)
    print(f"\nFILE: {path}")
    print("SHEETS:", wb.sheetnames)
    for ws in wb.worksheets:
        print(f"SHEET: {ws.title} ROWS {ws.max_row} COLS {ws.max_column}")
        nonempty = 0
        formulas = []
        labels = []

        for row in ws.iter_rows():
            for cell in row:
                if cell.value in (None, ""):
                    continue
                nonempty += 1
                if isinstance(cell.value, str) and cell.value.startswith("="):
                    if len(formulas) < 40:
                        formulas.append((cell.coordinate, cell.value))
                elif isinstance(cell.value, str):
                    value = " ".join(cell.value.split())
                    if value and len(labels) < 80:
                        labels.append((cell.coordinate, value))

        print("NONEMPTY:", nonempty)
        print("LABELS:", json.dumps(labels, ensure_ascii=False))
        print("FORMULAS:", json.dumps(formulas, ensure_ascii=False))
        print("ROW_SUMMARY_START")
        for row_idx in range(1, ws.max_row + 1):
            parts = []
            for cell in ws[row_idx]:
                if cell.value not in (None, ""):
                    parts.append(f"{cell.coordinate}={cell.value}")
            if parts:
                print(f"ROW {row_idx}: " + " | ".join(parts))
        print("ROW_SUMMARY_END")
