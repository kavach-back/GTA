import { query } from '../db.js';

export async function registerSeller(orgData) {
  const result = await query(
    'INSERT INTO organizations (type, legal_name, country) VALUES (, , ) RETURNING id',
    ['seller', orgData.name, orgData.country]
  );
  return result.rows[0].id;
}

export async function updateVerificationStatus(orgId, status) {
  await query('UPDATE seller_verifications SET status =  WHERE org_id = ', [status, orgId]);
}
