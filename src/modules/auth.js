import argon2 from 'argon2';
import { query } from '../db.js';

export async function hashPassword(password) {
  return await argon2.hash(password);
}

export async function verifyPassword(hash, password) {
  return await argon2.verify(hash, password);
}
