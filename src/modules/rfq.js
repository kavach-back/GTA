import { query } from '../db.js';

export async function submitRFQ(buyerId, productId, quantity) {
  const result = await query(
    'INSERT INTO rfqs (buyer_id, product_id, quantity) VALUES (, , ) RETURNING id',
    [buyerId, productId, quantity]
  );
  // Trigger Discovery Agent here
  return result.rows[0].id;
}
