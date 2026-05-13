from pathlib import Path
import getpass
import sys

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from backend.security.crypto import encrypt_value

key = getpass.getpass('APP_SECRET_KEY: ').strip()
token = getpass.getpass('Telegram bot token: ').strip()
chat_id = input('Telegram chat ID: ').strip()

print('\nAdd these lines to your .env file:\n')
print(f'APP_SECRET_KEY={key}')
print(f'TELEGRAM_BOT_TOKEN_ENC={encrypt_value(token, key)}')
print(f'TELEGRAM_CHAT_ID_ENC={encrypt_value(chat_id, key)}')
print('DRY_RUN_MODE=false')
print('HOST=127.0.0.1')
print('PORT=8000')
