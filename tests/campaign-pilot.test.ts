import assert from 'node:assert/strict';
import test from 'node:test';
import { createCampaign, draftCampaign, approveCampaign, approvedCampaign, authorizeLaunch, recordManualPublication } from '../src/lib/campaign-pilot.mjs';

const brief = {
  id: 'cotizaciones-whatsapp',
  clientId: '3dev',
  offer: 'Página de cotización por WhatsApp por $5,900 MXN',
  audience: 'Negocios de servicios de distintos giros',
  zone: 'Puebla y Cholula',
  destination: 'WhatsApp Business de 3DEV por confirmar',
  budgetCents: 100000,
};
const ads = [
  { headline: 'Recibe solicitudes más completas', body: 'Pide servicio, zona y fecha en el primer mensaje.', creative: 'Conversación ilustrada con la etiqueta Ejemplo.', greeting: '¿Qué ofrece tu negocio?' },
  { headline: 'Página de cotización por $5,900 MXN', body: 'Muestra tus servicios y facilita la cotización por WhatsApp.', creative: 'Gráfica de la oferta con tres elementos del paquete.', greeting: '¿Cómo te piden cotización hoy?' },
];

test('un borrador requiere revisión y una revisión anterior no autoriza la nueva versión', async () => {
  const original = createCampaign(brief);
  assert.deepEqual(original.versions, []);
  const draft = await draftCampaign(original, async input => {
    assert.equal(input.budgetCents, 100000);
    return ads;
  });
  assert.throws(() => approvedCampaign(draft), /requiere revisión/);
  const first = approveCampaign(draft, { version: 1, reviewer: 'Marco', now: new Date(0) });
  assert.equal(approvedCampaign(first).approval.reviewer, 'Marco');
  const second = await draftCampaign(first, async () => ads);
  assert.throws(() => approveCampaign(second, { version: 1, reviewer: 'Marco' }), /última versión/);
  assert.throws(() => approvedCampaign(second), /requiere revisión/);
  assert.equal(second.versions[0].approval.reviewer, 'Marco');
});

test('rechaza presupuestos inválidos y anuncios duplicados', async () => {
  assert.throws(() => createCampaign({ ...brief, budgetCents: -1 }), /presupuesto/);
  await assert.rejects(draftCampaign(createCampaign(brief), async () => [ads[0], ads[0]]), /distintos/);
});

test('separa revisión de anuncios de autorización de campaña y gasto', async () => {
  const draft = await draftCampaign(createCampaign(brief), async () => ads);
  const request = { clientId: '3dev', campaignId: brief.id, version: 1, destination: 'WhatsApp Business verificado de 3DEV', spendCapCents: 100000, reviewer: 'Marco', now: new Date(0) };
  assert.throws(() => authorizeLaunch(draft, request), /anuncios aprobada/);
  const approved = approveCampaign(draft, { version: 1, reviewer: 'Marco' });
  assert.throws(() => authorizeLaunch(approved, { ...request, clientId: 'otro' }), /cliente/);
  assert.throws(() => authorizeLaunch(approved, { ...request, spendCapCents: 100001 }), /tope de gasto/);
  assert.throws(() => authorizeLaunch(approved, { ...request, destination: 'pendiente de confirmar' }), /destino real/);
  const authorized = authorizeLaunch(approved, request);
  assert.equal(authorized.launchApprovals[0].spendCapCents, 100000);
  assert.equal(authorized.launchApprovals[0].reviewer, 'Marco');
  assert.throws(() => authorizeLaunch(authorized, request), /ya tiene autorización/);
  const revised = await draftCampaign(authorized, async () => ads);
  assert.throws(() => authorizeLaunch(revised, { ...request, version: 2 }), /anuncios aprobada/);
});

test('registra por variante la publicación manual reportada sin publicarla', async () => {
  const draft = await draftCampaign(createCampaign(brief), async () => ads);
  const approved = approveCampaign(draft, { version: 1, reviewer: 'Marco' });
  const report = { clientId: '3dev', campaignId: brief.id, version: 1, variant: 'A', date: '2026-12-04', source: 'captura-interna-1', operator: 'Marco' };
  assert.throws(() => recordManualPublication(approved, report), /autorización/);
  const authorized = authorizeLaunch(approved, { clientId: '3dev', campaignId: brief.id, version: 1, destination: 'WhatsApp comercial confirmado', spendCapCents: 100000, reviewer: 'Marco' });
  assert.throws(() => recordManualPublication(authorized, { ...report, clientId: 'otro' }), /cliente/);
  assert.throws(() => recordManualPublication(authorized, { ...report, date: '2026-02-30' }), /Fecha/);
  const recorded = recordManualPublication(authorized, report);
  assert.equal(recorded.manualPublications[0].source, 'captura-interna-1');
  assert.throws(() => recordManualPublication(recorded, report), /ya tiene/);
});
