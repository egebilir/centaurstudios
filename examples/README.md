# Ready-made automations

Small, working projects that Centaur Studios adapts to a client's data and tools.

| Folder | What it does | Run |
|---|---|---|
| `excel-report-merger` | Merges every monthly `.xlsx` in a folder into one workbook with totals by product and month | `python merge_reports.py <folder>` |
| `file-organizer` | Sorts a messy folder into Images, Documents, Spreadsheets, Archives and Installers | `python organize.py <folder> --dry-run` |
| `telegram-order-bot` | Takes orders in a Telegram chat, prices them from a menu and forwards them to the owner | `python bot.py` |
| `whatsapp-faq-bot` | Answers common questions on WhatsApp through the Cloud API webhook | `flask --app app run` |

Each folder has its own `requirements.txt` where it needs one. The order and FAQ logic live in plain modules (`menu.py`, `faq.py`) so they can be tested without a network.
