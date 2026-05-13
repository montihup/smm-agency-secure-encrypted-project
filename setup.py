from pathlib import Path
import getpass
import sys

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT))

from backend.security.crypto import generate_key, encrypt_value

ENV_PATH = ROOT / '.env'


def ask_value(label, secret=False):
    prompt = f'{label}: '
    value = getpass.getpass(prompt) if secret else input(prompt)
    value = value.strip()
    while not value:
        print('The value cannot be empty.')
        value = getpass.getpass(prompt) if secret else input(prompt)
        value = value.strip()
    return value


def build_env_text(key, token_enc, chat_id_enc, host, port, dry_run):
    lines = [
        f'APP_SECRET_KEY={key}',
        f'TELEGRAM_BOT_TOKEN_ENC={token_enc}',
        f'TELEGRAM_CHAT_ID_ENC={chat_id_enc}',
        f'DRY_RUN_MODE={str(dry_run).lower()}',
        f'HOST={host}',
        f'PORT={port}',
        ''
    ]
    return '\n'.join(lines)


def save_env():
    if ENV_PATH.exists():
        answer = input('.env already exists. Overwrite it? [y/N]: ').strip().lower()
        if answer not in {'y', 'yes'}:
            print('Setup cancelled.')
            return
    token = ask_value('Enter Telegram bot token', secret=True)
    chat_id = ask_value('Enter Telegram chat ID')
    host = input('Host [127.0.0.1]: ').strip() or '127.0.0.1'
    port = input('Port [8000]: ').strip() or '8000'
    dry_run_answer = input('Enable dry-run mode for local testing? [y/N]: ').strip().lower()
    dry_run = dry_run_answer in {'y', 'yes'}
    key = generate_key()
    token_enc = encrypt_value(token, key)
    chat_id_enc = encrypt_value(chat_id, key)
    ENV_PATH.write_text(build_env_text(key, token_enc, chat_id_enc, host, port, dry_run), encoding='utf-8')
    print('\nDone: .env file has been created.')
    print('Run the project with: python backend/server.py')


if __name__ == '__main__':
    save_env()
