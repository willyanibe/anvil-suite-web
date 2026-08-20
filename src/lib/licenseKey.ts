import * as crypto from "crypto";

export function generateLicenseKey(): string {
  const segments = Array.from({ length: 4 }, () =>
    crypto.randomBytes(3).toString("hex").toUpperCase()
  );
  return `ANVIL-${segments.join("-")}`;
}
