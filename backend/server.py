from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.parse import urlparse
from pathlib import Path
import json
import os
import sys

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'public'
sys.path.insert(0, str(ROOT))

from backend.lead_service import process_lead
from backend.settings import DRY_RUN_MODE, HOST, PORT
from backend.telegram_client import TelegramError


class AppHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def json_response(self, status, payload):
        body = json.dumps(payload, ensure_ascii=False).encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Content-Length', str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        path = urlparse(self.path).path
        if path == '/api/health':
            self.json_response(200, {'ok': True, 'dryRun': DRY_RUN_MODE})
            return
        if path.startswith('/api/'):
            self.json_response(404, {'ok': False, 'error': 'Page not found'})
            return
        super().do_GET()

    def do_POST(self):
        if urlparse(self.path).path != '/api/lead':
            self.json_response(404, {'ok': False, 'error': 'Page not found'})
            return
        try:
            length = int(self.headers.get('Content-Length', 0))
            raw = self.rfile.read(length).decode('utf-8')
            data = json.loads(raw or '{}')
            self.json_response(200, process_lead(data))
        except ValueError as error:
            self.json_response(422, {'ok': False, 'error': str(error)})
        except (RuntimeError, TelegramError):
            self.json_response(502, {'ok': False, 'error': 'The request could not be sent'})


if __name__ == '__main__':
    os.chdir(PUBLIC)
    server = ThreadingHTTPServer((HOST, PORT), AppHandler)
    mode = 'dry-run' if DRY_RUN_MODE else 'telegram'
    print(f'Open site: http://{HOST}:{PORT}')
    print(f'Lead mode: {mode}')
    server.serve_forever()
