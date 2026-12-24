import {sha256} from '@noble/hashes/sha2.js';

// OBS expects standard Base64 of the raw digest at both steps.
const sha256Base64 = (value: string): string => btoa(String.fromCharCode(...sha256(value)));

/**
 * Compute the authentication response for the OBS Identify message.
 * @param salt Salt from Hello.
 * @param challenge Challenge from Hello.
 * @param password Plaintext password.
 * @returns Base64-encoded challenge response.
 */
export default function (salt: string, challenge: string, password: string): string {
	const secret = sha256Base64(password + salt);

	return sha256Base64(secret + challenge);
}
