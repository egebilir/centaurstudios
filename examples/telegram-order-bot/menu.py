"""Order logic for the Telegram bot: pure functions, no network, easy to test."""

MENU = {
    "espresso": 2.80,
    "latte": 3.60,
    "croissant": 2.90,
    "banana bread": 3.20,
}


def parse_order(text: str) -> tuple[list[tuple[str, int, float]], list[str]]:
    """Turn 'two latte, 1 croissant, tea' into priced lines and unknown items.

    Accepts '2 latte', 'latte x2' or a bare item name (quantity 1).
    """
    words = {"one": 1, "two": 2, "three": 3, "four": 4, "five": 5}
    lines, unknown = [], []
    for part in text.lower().replace(" and ", ",").split(","):
        part = part.strip()
        if not part:
            continue
        qty, name = 1, part
        tokens = part.split()
        if tokens[0].isdigit():
            qty, name = int(tokens[0]), " ".join(tokens[1:])
        elif tokens[0] in words:
            qty, name = words[tokens[0]], " ".join(tokens[1:])
        elif len(tokens) > 1 and tokens[-1].startswith("x") and tokens[-1][1:].isdigit():
            qty, name = int(tokens[-1][1:]), " ".join(tokens[:-1])
        name = name.strip().rstrip("s") if name.strip() not in MENU else name.strip()
        if name in MENU:
            lines.append((name, qty, round(MENU[name] * qty, 2)))
        else:
            unknown.append(part)
    return lines, unknown


def summary(lines: list[tuple[str, int, float]]) -> str:
    total = round(sum(price for _, _, price in lines), 2)
    rows = [f"{qty} x {name}: {price:.2f}" for name, qty, price in lines]
    return "\n".join(rows + [f"Total: {total:.2f}"])


def menu_text() -> str:
    return "\n".join(f"{name}: {price:.2f}" for name, price in MENU.items())
