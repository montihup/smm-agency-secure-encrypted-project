from .validators import optional, validate_lead


def add_line(lines, title, value):
    if value:
        lines.append(f'<b>{title}:</b> {value}')


def build_message(data):
    name, phone, service, message = validate_lead(data)
    lines = [
        '<b>New request from the PulseUp website</b>',
        f'<b>Name:</b> {name}',
        f'<b>Contact:</b> {phone}',
        f'<b>Service:</b> {service}',
        f'<b>Task:</b> {message}',
    ]
    add_line(lines, 'Selected plan', optional(data, 'plan'))
    add_line(lines, 'Billing period', optional(data, 'billing'))
    add_line(lines, 'Promo code', optional(data, 'promo'))
    add_line(lines, 'Consultation time', optional(data, 'slot'))
    add_line(lines, 'Estimated budget', optional(data, 'budget'))
    add_line(lines, 'Request source', optional(data, 'source'))
    add_line(lines, 'Page', optional(data, 'page'))
    add_line(lines, 'URL', optional(data, 'url'))
    add_line(lines, 'Created at', optional(data, 'createdAt'))
    return '\n'.join(lines)
