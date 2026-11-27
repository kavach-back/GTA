import { query } from '../db.js';

export async function getOwnerStats() {
  const result = await query(`
    SELECT 
      (SELECT COUNT(*) FROM organizations) as total_sellers,
      (SELECT COUNT(*) FROM deals WHERE status = 'confirmed') as total_deals,
      (SELECT SUM(floor_price_minor) FROM products) as total_inventory_value
  `);
  return result.rows[0];
}
