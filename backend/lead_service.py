from .message_builder import build_message
from .settings import DRY_RUN_MODE
from .telegram_client import send_message


def process_lead(data):
    message = build_message(data)
    if DRY_RUN_MODE:
        print('\n--- DRY RUN LEAD ---')
        print(message)
        print('--- END DRY RUN LEAD ---\n')
        return {'ok': True, 'mode': 'dry-run'}
    send_message(message)
    return {'ok': True, 'mode': 'telegram'}
