# PulseUp — Secure SMM Agency Website

PulseUp is a full-cycle SMM agency website built as a course/portfolio project. It includes a modern responsive frontend, pricing cards, case studies, a package advisor, a budget calculator, a consultation booking block and a secure backend lead form.

## Main Features

- Responsive landing page for an SMM agency
- Services, pricing packages and case studies
- Promo code recalculation: `START10` and `GROWTH15`
- Package advisor based on niche, goal and budget
- Monthly SMM budget calculator
- Consultation time selection
- Main lead form and footer checklist form
- Light and dark theme switcher
- Cookie notification
- Python backend endpoint for lead submission
- Telegram lead delivery through encrypted secrets
- Dry-run mode for local testing without Telegram credentials

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- Python 3
- `http.server` for the local backend
- `cryptography` for encrypted secret storage
- Telegram Bot API for lead delivery

## Project Structure

```text
smm_agency_secure_encrypted_project/
├── public/
│   ├── index.html
│   ├── css/
│   ├── js/
│   │   ├── core/
│   │   ├── data/
│   │   ├── render/
│   │   ├── features/
│   │   └── ui/
│   └── assets/
├── backend/
│   ├── server.py
│   ├── settings.py
│   ├── env_loader.py
│   ├── validators.py
│   ├── message_builder.py
│   ├── telegram_client.py
│   ├── lead_service.py
│   ├── security/
│   └── tools/
├── setup.py
├── requirements.txt
├── .env.example
├── .gitignore
└── README.md
```

## Quick Start

### 1. Install dependencies

```bash
pip install -r requirements.txt
```

### 2. Create a local `.env` file

For a quick local demo without real Telegram credentials, copy the example file:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

The example file uses:

```env
DRY_RUN_MODE=true
```

In dry-run mode, submitted leads are printed to the terminal instead of being sent to Telegram.

### 3. Run the site

```bash
python backend/server.py
```

Then open:

```text
http://127.0.0.1:8000
```

### 4. Test the backend health endpoint

```text
http://127.0.0.1:8000/api/health
```

Expected response:

```json
{"ok": true, "dryRun": true}
```

## Telegram Setup

To send real leads to Telegram, run:

```bash
python setup.py
```

The setup script will:

- ask for a Telegram bot token
- ask for a Telegram chat ID
- generate `APP_SECRET_KEY`
- encrypt the bot token and chat ID
- create a ready-to-use `.env` file

After setup, make sure dry-run mode is disabled:

```env
DRY_RUN_MODE=false
```

## `.env` Format

```env
APP_SECRET_KEY=generated_secret_key
TELEGRAM_BOT_TOKEN_ENC=encrypted_bot_token
TELEGRAM_CHAT_ID_ENC=encrypted_chat_id
DRY_RUN_MODE=false
HOST=127.0.0.1
PORT=8000
```

For local UI testing only, you can use:

```env
DRY_RUN_MODE=true
HOST=127.0.0.1
PORT=8000
```

## Security Notes

- Telegram credentials are not stored in HTML, CSS or JavaScript.
- Frontend code only sends requests to `/api/lead`.
- `.env` is ignored by Git and must not be committed.
- Tokens can be stored in encrypted form with `APP_SECRET_KEY`.
- User input is escaped before being inserted into the Telegram HTML message.

## Useful Commands

Run the project:

```bash
python backend/server.py
```

Generate only a Fernet key:

```bash
python backend/tools/create_key.py
```

Encrypt Telegram secrets manually:

```bash
python backend/tools/encrypt_secrets.py
```

## Portfolio Description

A secure full-stack landing page for an SMM agency. The project demonstrates modular frontend architecture, dynamic UI rendering with vanilla JavaScript, a Python backend API, form validation, Telegram integration and encrypted environment secrets.
