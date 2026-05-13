try:
    from cryptography.fernet import Fernet, InvalidToken
except ImportError:
    Fernet = None
    InvalidToken = Exception


class SecretError(RuntimeError):
    pass


def ensure_crypto():
    if Fernet is None:
        raise SecretError('Install dependencies first: pip install -r requirements.txt')


def generate_key():
    ensure_crypto()
    return Fernet.generate_key().decode('utf-8')


def encrypt_value(value, key):
    ensure_crypto()
    value = str(value or '').strip()
    if not value:
        raise SecretError('An empty value cannot be encrypted')
    return Fernet(key.encode('utf-8')).encrypt(value.encode('utf-8')).decode('utf-8')


def decrypt_value(value, key):
    ensure_crypto()
    try:
        data = Fernet(key.encode('utf-8')).decrypt(value.encode('utf-8'))
        return data.decode('utf-8').strip()
    except (InvalidToken, ValueError) as error:
        raise SecretError('Could not decrypt secrets') from error
