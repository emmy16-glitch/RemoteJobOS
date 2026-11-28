// Onchain receipt ledger — types only, no DB writes yet.
// Mirrors the planned Supabase migration
// supabase/migrations/0026_agent_market_ledger.sql

export type AgentLedgerEntry = {
  id: string;
  jobId: string;
  applicationId: string;
  agentEnsName: string;
  agentWalletAddress: string;
  swapTxHash: string | null;
  swapFromToken: string | null;
  swapToToken: string | null;
  swapAmount: string | null;
  status: "pending" | "settled" | "failed";
  createdAt: string;
};
