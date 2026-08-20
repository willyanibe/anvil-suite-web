import nacl from "tweetnacl";
import { EntitlementPayload, SignedEntitlement } from "./types";

function getSecretKey(): Uint8Array {
  const b64 = process.env.ANVIL_ED25519_SECRET_KEY;
  if (!b64) {
    throw new Error("ANVIL_ED25519_SECRET_KEY is not set");
  }
  return Buffer.from(b64, "base64");
}

function canonicalize(payload: EntitlementPayload): string {
  return JSON.stringify(payload, Object.keys(payload).sort());
}

export function signEntitlement(payload: EntitlementPayload): SignedEntitlement {
  const secretKey = getSecretKey();
  const message = Buffer.from(canonicalize(payload), "utf8");
  const signature = nacl.sign.detached(message, secretKey);
  return {
    payload,
    signature: Buffer.from(signature).toString("base64"),
  };
}

export function verifyEntitlement(entitlement: SignedEntitlement, publicKeyB64: string): boolean {
  const publicKey = Buffer.from(publicKeyB64, "base64");
  const message = Buffer.from(canonicalize(entitlement.payload), "utf8");
  const signature = Buffer.from(entitlement.signature, "base64");
  return nacl.sign.detached.verify(message, signature, publicKey);
}
