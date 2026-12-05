"""WhatsApp Cloud API webhook that answers FAQs (Flask).

Setup:  pip install -r requirements.txt
        export VERIFY_TOKEN=<any secret string you also enter in Meta's webhook settings>
        export WA_TOKEN=<permanent access token>      WA_PHONE_ID=<phone number id>
Run:    flask --app app run        (expose it with HTTPS, then register the URL in Meta)
"""
import os

import requests
from flask import Flask, request

from faq import answer

app = Flask(__name__)
GRAPH = "https://graph.facebook.com/v20.0"


def send_text(to: str, body: str) -> None:
    requests.post(
        f"{GRAPH}/{os.environ['WA_PHONE_ID']}/messages",
        headers={"Authorization": f"Bearer {os.environ['WA_TOKEN']}"},
        json={"messaging_product": "whatsapp", "to": to, "type": "text", "text": {"body": body}},
        timeout=10,
    )


@app.get("/webhook")
def verify():
    ok = request.args.get("hub.mode") == "subscribe" and request.args.get("hub.verify_token") == os.environ.get("VERIFY_TOKEN")
    return (request.args.get("hub.challenge", ""), 200) if ok else ("Forbidden", 403)


@app.post("/webhook")
def receive():
    payload = request.get_json(silent=True) or {}
    for entry in payload.get("entry", []):
        for change in entry.get("changes", []):
            for msg in change.get("value", {}).get("messages", []):
                if msg.get("type") == "text":
                    send_text(msg["from"], answer(msg["text"]["body"]))
    return "ok", 200
