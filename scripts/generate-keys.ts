import nacl from "tweetnacl";

const keypair = nacl.sign.keyPair();

const secretKeyB64 = Buffer.from(keypair.secretKey).toString("base64");
const publicKeyB64 = Buffer.from(keypair.publicKey).toString("base64");

console.log("ANVIL_ED25519_SECRET_KEY (server env var only, never commit):");
console.log(secretKeyB64);
console.log("");
console.log("ANVIL_ED25519_PUBLIC_KEY (ship this inside the addon, embed in core/license_client.py):");
console.log(publicKeyB64);
