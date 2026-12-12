const PLAN_QUOTAS = {
  free: { monthlyCredits: 500, maxConcurrentJobs: 2 },
  pro: { monthlyCredits: 25000, maxConcurrentJobs: 10 },
  scale: { monthlyCredits: 200000, maxConcurrentJobs: 50 },
};

class CreditLedgerService {
  constructor() {
    this.workspaces = new Map();
    this.processedRequests = new Set();
  }

  createWorkspace(id, plan = "free") {
    const quota = PLAN_QUOTAS[plan] || PLAN_QUOTAS.free;
    const ws = { id, plan, balance: quota.monthlyCredits, history: [] };
    this.workspaces.set(id, ws);
    return ws;
  }

  consumeCredits(workspaceId, requestId, tokensUsed) {
    if (this.processedRequests.has(requestId)) {
      return { status: "duplicate", balance: this.workspaces.get(workspaceId)?.balance ?? 0 };
    }
    const ws = this.workspaces.get(workspaceId);
    if (!ws) throw new Error(`Workspace not found: ${workspaceId}`);
    const cost = Math.max(1, Math.ceil(tokensUsed / 100));
    if (ws.balance < cost) {
      throw new Error("Insufficient AI credits");
    }
    ws.balance -= cost;
    this.processedRequests.add(requestId);
    ws.history.push({ requestId, delta: -cost, reason: "ai_completion" });
    return { status: "charged", cost, balance: ws.balance };
  }

  upgradePlan(workspaceId, newPlan) {
    const ws = this.workspaces.get(workspaceId);
    if (!ws || !PLAN_QUOTAS[newPlan]) throw new Error("Invalid workspace or plan");
    ws.plan = newPlan;
    ws.balance += PLAN_QUOTAS[newPlan].monthlyCredits;
    ws.history.push({ requestId: `upgrade_${Date.now()}`, delta: PLAN_QUOTAS[newPlan].monthlyCredits, reason: `plan_${newPlan}` });
    return ws;
  }
}

module.exports = { CreditLedgerService, PLAN_QUOTAS };
