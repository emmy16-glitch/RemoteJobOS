// Agent loop — stub, deliberately NOT wired into the worker yet.
// Flow: discover (existing) -> score (existing) -> human review
// (existing, mandatory for sensitive answers) -> submit fence
// (existing) -> onchain receipt (new: ENS identity + Uniswap tx).
//
// Safety: this loop must never invent credentials, never guess
// sensitive answers, never duplicate-submit, and never bypass
// CAPTCHA. Those fences stay in the existing code.

import type { AgentIdentity } from "./ens";
import type { AgentSwap } from "./uniswap";

export type AgentLoopInput = {
  jobId: string;
  applicationId: string;
  agent: AgentIdentity;
};

export type AgentLoopResult = {
  applicationId: string;
  agentEnsName: string;
  swap: AgentSwap | null;
  receiptRecorded: boolean;
};

export async function runAgentLoop(input: AgentLoopInput): Promise<AgentLoopResult> {
  void input;
  throw new Error("Agent loop not implemented yet");
}
