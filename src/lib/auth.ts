
const encoder = new TextEncoder();

function getSecret(): string {
  const secret = process.env.SESSION_SECRET;

  if (!secret || secret.length < 64) {
    throw new Error("A valid SESSION_SECRET is required");
  }

  return secret;
}

// Convert Uint8Array into a guaranteed ArrayBuffer
function toArrayBuffer(bytes: Uint8Array): ArrayBuffer {
  const buffer = new ArrayBuffer(bytes.byteLength);
  const view = new Uint8Array(buffer);

  view.set(bytes);

  return buffer;
}

// Encode bytes into Base64 URL-safe format
function encodeBase64Url(bytes: Uint8Array): string {
  let binary = "";

  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }

  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

// Decode Base64 URL-safe format
function decodeBase64Url(value: string): Uint8Array {
  if (!value || !/^[A-Za-z0-9_-]+$/.test(value)) {
    throw new Error("Invalid Base64URL value");
  }

  const base64 = value
    .replace(/-/g, "+")
    .replace(/_/g, "/");

  const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);

  const binary = atob(padded);

  return Uint8Array.from(binary, (c) => c.charCodeAt(0));
}

// Generate HMAC signing key
async function getKey(): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    toArrayBuffer(encoder.encode(getSecret())),
    {
      name: "HMAC",
      hash: "SHA-256",
    },
    false,
    ["sign", "verify"]
  );
}

// Create signed session token
export async function createSessionToken(
  username: string
): Promise<string> {
  if (!username || username.length > 100) {
    throw new Error("Invalid username");
  }

  const expiresAt = Date.now() + 24 * 60 * 60 * 1000;

  const encodedUsername = encodeBase64Url(
    encoder.encode(username)
  );

  const payload = `${encodedUsername}.${expiresAt}`;

  const key = await getKey();

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    toArrayBuffer(encoder.encode(payload))
  );

  return `${payload}.${encodeBase64Url(
    new Uint8Array(signature)
  )}`;
}

// Verify signed session token
export async function verifySessionToken(
  token: string | undefined
): Promise<string | null> {
  if (!token || token.length > 2048) {
    return null;
  }

  try {
    const parts = token.split(".");

    if (parts.length !== 3) {
      return null;
    }

    const [encodedUsername, expiresAtStr, providedSig] = parts;

    if (
      !encodedUsername ||
      !/^\d+$/.test(expiresAtStr) ||
      !providedSig
    ) {
      return null;
    }

    const expiresAt = Number(expiresAtStr);

    if (
      !Number.isSafeInteger(expiresAt) ||
      Date.now() >= expiresAt
    ) {
      return null;
    }

    const payload = `${encodedUsername}.${expiresAtStr}`;

    const key = await getKey();

    const isValid = await crypto.subtle.verify(
      "HMAC",
      key,
      toArrayBuffer(decodeBase64Url(providedSig)),
      toArrayBuffer(encoder.encode(payload))
    );

    if (!isValid) {
      return null;
    }

    const username = new TextDecoder("utf-8", {
      fatal: true,
    }).decode(decodeBase64Url(encodedUsername));

    return username || null;
  } catch {
    return null;
  }
}
