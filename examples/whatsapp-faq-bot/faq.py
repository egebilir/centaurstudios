"""FAQ matching for the WhatsApp bot: keywords in, an answer out. No network."""

FAQ = [
    ({"hours", "open", "opening", "close", "closing"}, "We are open Monday to Saturday, 9:00 to 18:00."),
    ({"price", "prices", "cost", "how much"}, "Prices start at 25 EUR. Send us the details and we will quote exactly."),
    ({"deliver", "delivery", "shipping", "ship"}, "We deliver within the city in one working day."),
    ({"human", "person", "agent", "call"}, "Sure. A team member will write to you here during opening hours."),
]
FALLBACK = "Thanks for your message. I can answer questions about opening hours, prices and delivery. Write 'human' to reach a person."


def answer(text: str) -> str:
    lowered = text.lower()
    words = set(lowered.replace("?", " ").replace(",", " ").split())
    for keys, reply in FAQ:
        if any((k in words) or (" " in k and k in lowered) for k in keys):
            return reply
    return FALLBACK
