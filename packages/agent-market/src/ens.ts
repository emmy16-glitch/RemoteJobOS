// Agent identity via ENS — stub.
// Target prize: ENS Best ENS Integration for AI Agents ($2,500).
// Rule: ENS must do real work (resolve address, store metadata,
// gate access, enable discovery). Demo must be functional,
// no hard-coded values.

export type AgentIdentity = {
  ensName: string;
  walletAddress: string;
  roleFamilies: string[];
  remoteScope: string;
  reputationScore: number;
};

export async function resolveAgentIdentity(ensName: string): Promise<AgentIdentity> {
  throw new Error(`ENS resolution not implemented yet: ${ensName}`);
}

export async function readAgentTextRecord(ensName: string, key: string): Promise<string | null> {
  void ensName;
  void key;
  throw new Error("ENS text-record read not implemented yet");
}
