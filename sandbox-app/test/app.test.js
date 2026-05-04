const test = require("node:test");
const assert = require("node:assert/strict");
const {
  ingestUsageEvent,
  invoicePreview,
  writeMockStripeInvoiceItem,
  getReconciliation,
  setFeatureFlag,
  getFeatureFlag,
  resetStore
} = require("../src/services/store");

test("deduplicates repeated usage events and keeps preview totals stable", () => {
  resetStore();

  const first = ingestUsageEvent({
    accountId: "acct_1",
    eventId: "evt_1",
    units: 5
  });
  assert.equal(first.accepted, true);
  assert.equal(first.deduped, false);

  const dup = ingestUsageEvent({
    accountId: "acct_1",
    eventId: "evt_1",
    units: 5
  });
  assert.equal(dup.accepted, false);
  assert.equal(dup.deduped, true);

  const preview = invoicePreview("acct_1");
  assert.equal(preview.totalUnits, 5);
  assert.equal(preview.totalCents, 500);
});

test("supports mock stripe write and reconciliation logs", () => {
  resetStore();

  const item = writeMockStripeInvoiceItem({
    accountId: "acct_2",
    amountCents: 1200,
    description: "mock invoice item"
  });

  assert.equal(item.status, "simulated");
  assert.equal(item.amountCents, 1200);

  const recon = getReconciliation("acct_2");
  assert.ok(recon.length >= 1);
  assert.equal(recon[0].type, "mock_stripe_invoice_item_written");
});

test("supports fake feature flag states", () => {
  resetStore();

  setFeatureFlag("acct_3", "off");
  assert.equal(getFeatureFlag("acct_3"), "off");

  setFeatureFlag("acct_3", "limited");
  assert.equal(getFeatureFlag("acct_3"), "limited");

  setFeatureFlag("acct_3", "on");
  assert.equal(getFeatureFlag("acct_3"), "on");
});
