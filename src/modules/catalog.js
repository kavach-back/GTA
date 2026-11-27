import { query } from '../db.js';

export async function addProduct(orgId, productData) {
  // Manual Rule: Floor price minor units mein store hoga
  const { name, price, currency } = productData;
  await query(
    'INSERT INTO products (org_id, name, floor_price_minor, currency) VALUES (, , , )',
    [orgId, name, price, currency]
  );
}
