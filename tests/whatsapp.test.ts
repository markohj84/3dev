import { test } from 'node:test';
import assert from 'node:assert/strict';
import { conversationUrl, validPhone } from '../src/lib/whatsapp.ts';

test('the visitor phone remains in the message, never the destination', () => {
  const url = new URL(conversationUrl(' Luz & José ', '+52 222 000 0000', ['Marca', 'IA']));
  assert.equal(url.origin + url.pathname, 'https://wa.me/522214100378');
  assert.equal(url.searchParams.get('text'), 'Hola, 3dev. Soy Luz & José.\nMe interesa Marca + IA.\nMi WhatsApp es +52 222 000 0000.');
});

test('the web offer overrides previous interests and preserves the quoted price', () => {
  const message = new URL(conversationUrl('Luz', '2220000000', ['IA'], 'Hola, 3dev. Me interesa Web Esencial ($5,000 MXN).')).searchParams.get('text')!;
  assert.match(message, /Web Esencial \(\$5,000 MXN\)/);
  assert.doesNotMatch(message, /IA/);
  assert.equal(message.match(/Hola/g)?.length, 1);
});

test('phone validation accepts local and international formats', () => {
  for (const phone of ['222 000 0000', '+52 (222) 000-0000']) assert.ok(validPhone(phone));
  for (const phone of ['222', '2220000000x', '2220000000000000']) assert.ok(!validPhone(phone));
});
