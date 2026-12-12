const assert = require("assert");
const { CreditLedgerService } = require("../src/lib/credits");

const ledger = new CreditLedgerService();
ledger.createWorkspace("ws_1", "free");

const charge1 = ledger.consumeCredits("ws_1", "req_101", 450);
assert.strictEqual(charge1.status, "charged");
assert.strictEqual(charge1.cost, 5);
assert.strictEqual(charge1.balance, 495);

// Idempotency check
const dup = ledger.consumeCredits("ws_1", "req_101", 450);
assert.strictEqual(dup.status, "duplicate");
assert.strictEqual(dup.balance, 495);

// Upgrade plan
const upgraded = ledger.upgradePlan("ws_1", "pro");
assert.strictEqual(upgraded.plan, "pro");
assert.strictEqual(upgraded.balance, 25495);

assert.throws(() => ledger.consumeCredits("ws_1", "req_big", 99999999), /Insufficient AI credits/);
console.log("nextjs-ai-saas-boilerplate tests passed!");
