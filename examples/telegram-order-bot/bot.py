"""Telegram order bot (python-telegram-bot v21+).

Setup:  pip install -r requirements.txt
        export BOT_TOKEN=<token from @BotFather>
        export OWNER_CHAT_ID=<your numeric chat id>   # orders are forwarded here
Run:    python bot.py

Customers send /menu, then an order such as 'two latte, 1 croissant'. The bot
replies with the priced total and forwards the order to the owner.
"""
import logging
import os

from telegram import Update
from telegram.ext import Application, CommandHandler, ContextTypes, MessageHandler, filters

from menu import menu_text, parse_order, summary

logging.basicConfig(level=logging.INFO)


async def start(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    await update.message.reply_text(
        "Hi! Send /menu to see what we have, or just type your order, for example: two latte, 1 croissant"
    )


async def show_menu(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    await update.message.reply_text(menu_text())


async def order(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    lines, unknown = parse_order(update.message.text)
    if not lines:
        await update.message.reply_text("I could not find a menu item in that. Send /menu to see the list.")
        return
    reply = summary(lines)
    if unknown:
        reply += "\nNot on the menu: " + ", ".join(unknown)
    await update.message.reply_text(reply)
    owner = os.environ.get("OWNER_CHAT_ID")
    if owner:
        who = update.effective_user.full_name
        await context.bot.send_message(chat_id=int(owner), text=f"New order from {who}:\n{reply}")


def main() -> None:
    app = Application.builder().token(os.environ["BOT_TOKEN"]).build()
    app.add_handler(CommandHandler("start", start))
    app.add_handler(CommandHandler("menu", show_menu))
    app.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, order))
    app.run_polling()


if __name__ == "__main__":
    main()
