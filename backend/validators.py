import html


def clean(value, limit=1200):
    text = str(value or '').strip()[:limit]
    return html.escape(text, quote=True)


def validate_lead(data):
    name = clean(data.get('name'), 120)
    phone = clean(data.get('phone'), 160)
    service = clean(data.get('service'), 160)
    message = clean(data.get('message'), 1200)
    if len(name) < 2:
        raise ValueError('Enter your name')
    if len(phone) < 4:
        raise ValueError('Enter a contact method')
    if not service:
        raise ValueError('Choose a service')
    if len(message) < 10:
        raise ValueError('Describe the task in more detail')
    return name, phone, service, message


def optional(data, key, limit=500):
    return clean(data.get(key), limit)
