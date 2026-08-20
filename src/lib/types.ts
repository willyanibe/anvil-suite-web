export type Tier = "free" | "ultra";
export type SeatType = "individual" | "studio";
export type ModuleId =
  | "blendermcp"
  | "quadify"
  | "printprep"
  | "blendunreal"
  | "uvstudio"
  | "cadprep";

export const ALL_MODULES: ModuleId[] = [
  "blendermcp",
  "quadify",
  "printprep",
  "blendunreal",
  "uvstudio",
  "cadprep",
];

export interface EntitlementPayload {
  tier: Tier;
  modules: ModuleId[];
  expiry: number | null;
  seat_id: string;
  seat_type: SeatType;
  issued_at: number;
  machine_fingerprint: string;
  token_balance: number;
  token_period_start: number;
}

export interface SignedEntitlement {
  payload: EntitlementPayload;
  signature: string;
}
