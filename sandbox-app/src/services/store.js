const state = {
  eventsByAccount: new Map(),
  seenEventIds: new Set(),
  mockStripeByAccount: new Map(),
  reconciliationByAccount: new Map(),
  featureFlagsByAccount: new Map()
};

function ensureArray(map, key) {
  if (!map.has(key)) {
    map.set(key, []);
  }
  return map.get(key);
}

function logReconciliation(accountId, entry) {
  const logs = ensureArray(state.reconciliationByAccount, accountId);
  logs.push({ timestamp: new Date().toISOString(), ...entry });
}

function setFeatureFlag(accountId, flagState) {
  state.featureFlagsByAccount.set(accountId, flagState);
}

function getFeatureFlag(accountId) {
  return state.featureFlagsByAccount.get(accountId) || "on";
}

function ingestUsageEvent(event) {
  const { accountId, eventId, units } = event;
  const dedupeKey = `${accountId}:${eventId}`;

  if (state.seenEventIds.has(dedupeKey)) {
    logReconciliation(accountId, {
      type: "usage_event_deduped",
      eventId,
      units
    });
    return { accepted: false, deduped: true };
  }

  state.seenEventIds.add(dedupeKey);
  const events = ensureArray(state.eventsByAccount, accountId);
  events.push({ accountId, eventId, units });

  logReconciliation(accountId, {
    type: "usage_event_accepted",
    eventId,
    units
  });

  return { accepted: true, deduped: false };
}

function invoicePreview(accountId) {
  const events = state.eventsByAccount.get(accountId) || [];
  const totalUnits = events.reduce((sum, e) => sum + e.units, 0);
  const ratePerUnit = 100;
  const totalCents = totalUnits * ratePerUnit;

  logReconciliation(accountId, {
    type: "invoice_preview_generated",
    totalUnits,
    totalCents
  });

  return { accountId, totalUnits, ratePerUnit, totalCents, currency: "usd" };
}

function writeMockStripeInvoiceItem(payload) {
  const { accountId, amountCents, description } = payload;
  const items = ensureArray(state.mockStripeByAccount, accountId);
  const item = {
    id: `mockii_${items.length + 1}`,
    accountId,
    amountCents,
    description,
    status: "simulated"
  };

  items.push(item);

  logReconciliation(accountId, {
    type: "mock_stripe_invoice_item_written",
    invoiceItemId: item.id,
    amountCents
  });

  return item;
}

function getReconciliation(accountId) {
  return state.reconciliationByAccount.get(accountId) || [];
}

function resetStore() {
  state.eventsByAccount.clear();
  state.seenEventIds.clear();
  state.mockStripeByAccount.clear();
  state.reconciliationByAccount.clear();
  state.featureFlagsByAccount.clear();
}

module.exports = {
  state,
  ingestUsageEvent,
  invoicePreview,
  writeMockStripeInvoiceItem,
  getReconciliation,
  setFeatureFlag,
  getFeatureFlag,
  resetStore
};
