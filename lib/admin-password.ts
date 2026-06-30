import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

const KEY_LENGTH = 64;

export function hashAdminPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, KEY_LENGTH).toString("hex");
  return `scrypt$${salt}$${hash}`;
}

export function verifyAdminPassword(password: string, storedHash: string) {
  const parts = storedHash.split("$");

  if (parts.length !== 3 || parts[0] !== "scrypt") {
    return false;
  }

  const salt = parts[1];
  const hash = parts[2];

  const candidate = scryptSync(password, salt, KEY_LENGTH);
  const digest = Buffer.from(hash, "hex");

  if (candidate.length !== digest.length) {
    return false;
  }

  return timingSafeEqual(candidate, digest);
}
