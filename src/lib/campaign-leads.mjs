const stages = ['consulta', 'calificado', 'propuesta', 'anticipo_confirmado', 'cerrado'];
const activeStages = new Set(['consulta', 'calificado', 'propuesta']);

function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T12:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function recordLeadEvent(campaign, input, operator, now = new Date()) {
  if (input?.clientId !== campaign.clientId || input.campaignId !== campaign.id) {
    throw new Error('El prospecto debe corresponder al cliente y la campaña');
  }
  if (typeof input.leadId !== 'string' || !/^[a-zA-Z0-9_-]{1,80}$/.test(input.leadId)) {
    throw new Error('Usa un identificador interno de prospecto');
  }
  if (!stages.includes(input.stage) || typeof operator !== 'string' || !operator.trim()) {
    throw new Error('Indica una etapa válida y el responsable');
  }
  if (typeof input.source !== 'string' || !input.source.trim()) {
    throw new Error('Indica de dónde procede este registro');
  }
  if (activeStages.has(input.stage) &&
    (typeof input.nextAction !== 'string' || !input.nextAction.trim() || !validDate(input.followUpDate))) {
    throw new Error('Indica siguiente acción y fecha de seguimiento válida');
  }
  const history = campaign.leadEvents ?? [];
  const previous = history.findLast(event => event.leadId === input.leadId);
  if (previous && previous.stage === input.stage &&
    (!activeStages.has(input.stage) ||
      (previous.nextAction === input.nextAction.trim() && previous.followUpDate === input.followUpDate))) return campaign;
  if (!previous && input.stage !== 'consulta') throw new Error('Registra primero la consulta');
  if (input.stage === 'anticipo_confirmado') {
    if (history.some(event => event.leadId === input.leadId && event.stage === 'anticipo_confirmado')) {
      throw new Error('Ya existe un anticipo confirmado para este prospecto');
    }
    if (previous?.stage !== 'propuesta' || !Number.isSafeInteger(input.amountCents) || input.amountCents <= 0 ||
      typeof input.paymentReference !== 'string' || !input.paymentReference.trim()) {
      throw new Error('El anticipo requiere propuesta, importe y referencia de pago confirmada');
    }
  }
  if (!previous && input.version != null) {
    const version = campaign.versions.find(item => item.number === input.version);
    if (!version?.approval || !['A', 'B'].includes(input.variant)) {
      throw new Error('La atribución del anuncio requiere una versión aprobada y una variante');
    }
  }
  const event = {
    leadId: input.leadId,
    stage: input.stage,
    source: input.source.trim(),
    operator: operator.trim(),
    at: now.toISOString(),
    ...(activeStages.has(input.stage) ? { nextAction: input.nextAction.trim(), followUpDate: input.followUpDate } : {}),
    ...(previous ? {} : { version: input.version ?? null, variant: input.variant ?? null }),
    ...(input.stage === 'anticipo_confirmado' ? {
      amountCents: input.amountCents,
      paymentReference: input.paymentReference.trim(),
    } : {}),
  };
  return { ...campaign, leadEvents: [...history, event] };
}

export function leadSummary(campaign) {
  const latest = new Map();
  const confirmed = new Map();
  for (const event of campaign.leadEvents ?? []) latest.set(event.leadId, event);
  for (const event of campaign.leadEvents ?? []) {
    if (event.stage === 'anticipo_confirmado' && !confirmed.has(event.leadId)) {
      confirmed.set(event.leadId, event.amountCents);
    }
  }
  return {
    byStage: Object.fromEntries(stages.map(stage => [stage, [...latest.values()].filter(event => event.stage === stage).length])),
    confirmedCents: [...confirmed.values()].reduce((total, amount) => total + amount, 0),
    followUps: [...latest.values()].filter(event => activeStages.has(event.stage) && event.followUpDate)
      .map(({ leadId, stage, nextAction, followUpDate }) => ({ leadId, stage, nextAction, followUpDate }))
      .sort((a, b) => a.followUpDate.localeCompare(b.followUpDate) || a.leadId.localeCompare(b.leadId)),
  };
}
