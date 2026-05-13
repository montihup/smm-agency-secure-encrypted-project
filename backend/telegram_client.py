from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError
import json
from .settings import validate_settings


class TelegramError(RuntimeError):
    pass


def send_message(text):
    token, chat_id = validate_settings()
    api_url = f'https://api.telegram.org/bot{token}/sendMessage'
    payload = json.dumps({
        'chat_id': chat_id,
        'text': text,
        'parse_mode': 'HTML',
        'disable_web_page_preview': True,
    }).encode('utf-8')
    request = Request(api_url, data=payload, headers={'Content-Type': 'application/json'})
    try:
        with urlopen(request, timeout=10) as response:
            body = json.loads(response.read().decode('utf-8'))
    except (HTTPError, URLError, TimeoutError) as exc:
        raise TelegramError('Could not send the request to Telegram') from exc
    if not body.get('ok'):
        raise TelegramError('Telegram rejected the request')
    return True
