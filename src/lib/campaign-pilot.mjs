// A campaign draft and its review are scoped to a single client.
function required(value, label) {
  if (typeof value !== 'string' || !value.trim()) throw new TypeError(label + ' es obligatorio');
  return value.trim();
}

export function createCampaign({ id, clientId, offer, audience, zone, destination, budgetCents }) {
  if (!Number.isSafeInteger(budgetCents) || budgetCents <= 0) {
    throw new RangeError('El presupuesto debe ser un importe positivo en centavos');
  }
  return {
    id: required(id, 'Campaña'),
    clientId: required(clientId, 'Cliente'),
    brief: {
      offer: required(offer, 'Oferta'),
      audience: required(audience, 'Público'),
      zone: required(zone, 'Zona'),
      destination: required(destination, 'Destino'),
      budgetCents,
      currency: 'MXN',
    },
    versions: [],
  };
}

export async function draftCampaign(campaign, generate) {
  const brief = structuredClone(campaign.brief);
  const ads = await generate(brief);
  if (!Array.isArray(ads) || ads.length !== 2) {
    throw new TypeError('Se requieren dos anuncios');
  }
  const normalized = ads.map(ad => ({
    headline: required(ad?.headline, 'Título'),
    body: required(ad?.body, 'Texto'),
    creative: required(ad?.creative, 'Pieza visual'),
    greeting: required(ad?.greeting, 'Saludo de WhatsApp'),
  }));
  if (normalized[0].body === normalized[1].body) {
    throw new TypeError('Los anuncios deben tener textos distintos');
  }
  const version = { number: campaign.versions.length + 1, brief, ads: normalized, approval: null };
  return { ...campaign, versions: [...campaign.versions, version] };
}

export function approveCampaign(campaign, { version, reviewer, now = new Date() }) {
  const current = campaign.versions.at(-1);
  if (!current || current.number !== version || current.approval) {
    throw new Error('Solo se puede aprobar la última versión pendiente');
  }
  const approved = {
    ...current,
    approval: { reviewer: required(reviewer, 'Revisor'), at: now.toISOString() },
  };
  return { ...campaign, versions: [...campaign.versions.slice(0, -1), approved] };
}

export function approvedCampaign(campaign) {
  const current = campaign.versions.at(-1);
  if (!current?.approval) throw new Error('La versión actual requiere revisión');
  return structuredClone(current);
}

export function authorizeLaunch(campaign, { clientId, campaignId, version, destination, spendCapCents, reviewer, now = new Date() }) {
  if (clientId !== campaign.clientId || campaignId !== campaign.id) {
    throw new Error('La autorización debe corresponder al cliente y la campaña');
  }
  const current = campaign.versions.at(-1);
  if (!current?.approval || current.number !== version) {
    throw new Error('La campaña requiere la versión actual de anuncios aprobada');
  }
  if (!Number.isSafeInteger(spendCapCents) || spendCapCents <= 0 || spendCapCents > current.brief.budgetCents) {
    throw new Error('El tope de gasto debe ser positivo y no superar el presupuesto del brief');
  }
  const target = required(destination, 'Destino');
  if (/pendiente|por confirmar/i.test(target)) throw new Error('Confirma el destino real antes de autorizar');
  if ((campaign.launchApprovals ?? []).some(item => item.version === version)) {
    throw new Error('Esta versión ya tiene autorización de campaña y gasto');
  }
  return { ...campaign, launchApprovals: [...(campaign.launchApprovals ?? []), {
    version, destination: target, spendCapCents, reviewer: required(reviewer, 'Revisor'), at: now.toISOString(),
  }] };
}

export function recordManualPublication(campaign, { clientId, campaignId, version, variant, date, source, operator, now = new Date() }) {
  if (clientId !== campaign.clientId || campaignId !== campaign.id) {
    throw new Error('La publicación reportada debe corresponder al cliente y la campaña');
  }
  const current = campaign.versions.at(-1);
  if (!current?.approval || current.number !== version ||
    !(campaign.launchApprovals ?? []).some(item => item.version === version)) {
    throw new Error('La versión requiere revisión y autorización de campaña y gasto');
  }
  if (!['A', 'B'].includes(variant)) throw new Error('Indica la variante A o B');
  const day = new Date(date + 'T12:00:00Z');
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
    !Number.isFinite(day.getTime()) || day.toISOString().slice(0, 10) !== date) {
    throw new Error('Fecha de publicación inválida');
  }
  const evidence = required(source, 'Referencia de publicación');
  const actor = required(operator, 'Responsable');
  if ((campaign.manualPublications ?? []).some(item => item.version === version && item.variant === variant)) {
    throw new Error('Esta variante ya tiene una publicación registrada');
  }
  return { ...campaign, manualPublications: [...(campaign.manualPublications ?? []), {
    version, variant, date, source: evidence, operator: actor, recordedAt: now.toISOString(),
  }] };
}
