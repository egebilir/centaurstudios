"""Sort a messy folder (like Downloads) into sub-folders by file type.

Usage:  python organize.py <folder> [--dry-run]

Moves files into Images, Documents, Spreadsheets, Archives, Installers, Other.
Never overwrites: a name clash gets a numeric suffix. --dry-run only prints the plan.
"""
import argparse
import shutil
from pathlib import Path

GROUPS = {
    "Images": {".jpg", ".jpeg", ".png", ".gif", ".webp", ".heic", ".svg"},
    "Documents": {".pdf", ".doc", ".docx", ".txt", ".md", ".rtf", ".odt"},
    "Spreadsheets": {".xls", ".xlsx", ".csv", ".ods"},
    "Archives": {".zip", ".rar", ".7z", ".tar", ".gz"},
    "Installers": {".exe", ".msi", ".dmg", ".pkg"},
}


def group_for(path: Path) -> str:
    ext = path.suffix.lower()
    for name, exts in GROUPS.items():
        if ext in exts:
            return name
    return "Other"


def free_name(target: Path) -> Path:
    if not target.exists():
        return target
    n = 1
    while True:
        candidate = target.with_name(f"{target.stem} ({n}){target.suffix}")
        if not candidate.exists():
            return candidate
        n += 1


def organize(folder: Path, dry_run: bool = False) -> dict:
    moved = {}
    for item in sorted(folder.iterdir()):
        if not item.is_file() or item.name.startswith("."):
            continue
        group = group_for(item)
        dest = free_name(folder / group / item.name)
        moved.setdefault(group, []).append(dest.name)
        if not dry_run:
            dest.parent.mkdir(exist_ok=True)
            shutil.move(str(item), dest)
    return moved


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("folder", type=Path)
    parser.add_argument("--dry-run", action="store_true")
    args = parser.parse_args()
    result = organize(args.folder, args.dry_run)
    for group, names in result.items():
        print(f"{group}: {len(names)} file(s)")
    print("Dry run, nothing moved." if args.dry_run else "Done.")
