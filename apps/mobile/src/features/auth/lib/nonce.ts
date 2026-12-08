import * as Crypto from 'expo-crypto'

const NONCE_BYTES = 32

const toHex = (bytes: Uint8Array) =>
  Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')

// Apple embeds the hashed value in the token; the server re-hashes the raw one to compare.
export async function createNonce() {
  const raw = toHex(Crypto.getRandomBytes(NONCE_BYTES))
  const hashed = await Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, raw)
  return { raw, hashed }
}
