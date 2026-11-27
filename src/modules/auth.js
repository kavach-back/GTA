import argon2 from 'argon2';
import { query } from '../db.js';

export async function hashPassword(password) {
  return await argon2.hash(password);
}

export async function verifyPassword(hash, password) {
  return await argon2.verify(hash, password);
}
import { authenticator } from 'otplib';
import { query } from '../db.js';

export async function generate2FASecret(userId) {
  const secret = authenticator.generateSecret();
  await query('UPDATE users SET mfa_secret =  WHERE id = ', [secret, userId]);
  return secret;
}

export function verify2FAToken(token, secret) {
  return authenticator.verify({ token, secret });
}
