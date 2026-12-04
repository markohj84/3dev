import test from 'node:test';
import assert from 'node:assert/strict';
import { leadSummary, recordLeadEvent } from '../src/lib/campaign-leads.mjs';

test('sigue una consulta hasta el anticipo sin contar dinero antes de confirmar', () => {
  const campaign = { id: 'piloto', clientId: '3dev', versions: [{ number: 1, approval: { reviewer: 'Marco' } }] };
  const input = { clientId: '3dev', campaignId: 'piloto', leadId: 'prospecto-1', source: 'WhatsApp, anuncio A', version: 1, variant: 'A', nextAction: 'Responder consulta', followUpDate: '2026-12-02' };
  const first = recordLeadEvent(campaign, { ...input, stage: 'consulta' }, 'Marco');
  assert.equal(leadSummary(first).confirmedCents, 0);
  assert.equal(recordLeadEvent(first, { ...input, stage: 'consulta' }, 'Marco'), first);
  const qualified = recordLeadEvent(first, { ...input, stage: 'calificado' }, 'Marco');
  const proposal = recordLeadEvent(qualified, { ...input, stage: 'propuesta' }, 'Marco');
  assert.throws(() => recordLeadEvent(proposal, { ...input, stage: 'anticipo_confirmado', amountCents: 295000 }, 'Marco'), /referencia/);
  const paid = recordLeadEvent(proposal, { ...input, stage: 'anticipo_confirmado', amountCents: 295000, paymentReference: 'pago-confirmado-1' }, 'Marco');
  assert.equal(leadSummary(paid).confirmedCents, 295000);
  assert.equal(leadSummary(paid).byStage.anticipo_confirmado, 1);
});

test('rechaza atribución no aprobada y eventos de otro cliente', () => {
  const campaign = { id: 'piloto', clientId: '3dev', versions: [] };
  const input = { clientId: '3dev', campaignId: 'piloto', leadId: 'prospecto-2', stage: 'consulta', source: 'WhatsApp', nextAction: 'Responder consulta', followUpDate: '2026-12-02' };
  assert.throws(() => recordLeadEvent(campaign, { ...input, clientId: 'otro' }, 'Marco'), /cliente/);
  assert.throws(() => recordLeadEvent(campaign, { ...input, version: 1, variant: 'A' }, 'Marco'), /versión aprobada/);
  assert.throws(() => recordLeadEvent(campaign, { ...input, stage: 'anticipo_confirmado' }, 'Marco'), /primero/);
});

test('un prospecto no puede confirmar dos veces el mismo anticipo', () => {
  const campaign = { id: 'piloto', clientId: '3dev', versions: [] };
  const input = { clientId: '3dev', campaignId: 'piloto', leadId: 'prospecto-3', source: 'WhatsApp', nextAction: 'Enviar propuesta', followUpDate: '2026-12-02' };
  const consulted = recordLeadEvent(campaign, { ...input, stage: 'consulta' }, 'Marco');
  const proposed = recordLeadEvent(consulted, { ...input, stage: 'propuesta' }, 'Marco');
  const paid = recordLeadEvent(proposed, { ...input, stage: 'anticipo_confirmado', amountCents: 295000, paymentReference: 'pago-1' }, 'Marco');
  const movedBack = recordLeadEvent(paid, { ...input, stage: 'propuesta' }, 'Marco');
  assert.throws(() => recordLeadEvent(movedBack, { ...input, stage: 'anticipo_confirmado', amountCents: 295000, paymentReference: 'pago-1' }, 'Marco'), /ya existe un anticipo/i);
  assert.equal(leadSummary(movedBack).confirmedCents, 295000);
  assert.equal(leadSummary({ ...movedBack, leadEvents: [...movedBack.leadEvents, paid.leadEvents.at(-1)] }).confirmedCents, 295000);
});

test('conserva la siguiente acción por prospecto y permite reprogramarla sin cambiar de etapa', () => {
  const campaign = { id: 'piloto', clientId: '3dev', versions: [] };
  const input = { clientId: '3dev', campaignId: 'piloto', leadId: 'prospecto-4', stage: 'consulta', source: 'referido' };
  assert.throws(() => recordLeadEvent(campaign, input, 'Marco'), /siguiente acción/);
  assert.throws(() => recordLeadEvent(campaign, { ...input, nextAction: 'Llamar', followUpDate: '2026-02-30' }, 'Marco'), /fecha de seguimiento/);
  const first = recordLeadEvent(campaign, { ...input, nextAction: 'Llamar', followUpDate: '2026-12-02' }, 'Marco');
  const revised = recordLeadEvent(first, { ...input, nextAction: 'Enviar propuesta', followUpDate: '2026-12-03' }, 'Marco');
  assert.equal(revised.leadEvents.length, 2);
  assert.deepEqual(leadSummary(revised).followUps, [{ leadId: 'prospecto-4', stage: 'consulta', nextAction: 'Enviar propuesta', followUpDate: '2026-12-03' }]);
  assert.equal(recordLeadEvent(revised, { ...input, nextAction: 'Enviar propuesta', followUpDate: '2026-12-03' }, 'Marco'), revised);
});
