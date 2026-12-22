// Canal de ventas de Quetzal para 3dev.
export const quetzalWhatsApp = 'https://wa.me/522214100378';

export function validPhone(value: string) {
  const digits = value.replace(/\D/g, '');
  return /^\+?[\d\s().-]+$/.test(value.trim()) && digits.length >= 10 && digits.length <= 15;
}

export function conversationUrl(name: string, phone: string, interests: string[], context = '') {
  const url = new URL(quetzalWhatsApp);
  const topic = context.replace(/^Hola, 3dev\.\s*/, '') ||
    (interests.length ? 'Me interesa ' + interests.join(' + ') + '.' : 'Quiero platicar sobre un proyecto.');
  url.searchParams.set('text', [
    'Hola, 3dev. Soy ' + name.trim() + '.',
    topic,
    'Mi WhatsApp es ' + phone.trim() + '.',
  ].join('\n'));
  return url.href;
}
