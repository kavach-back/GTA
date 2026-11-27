import { query } from '../db.js';
import { turtleWalk } from '../ai/rules/turtle_walk.js';

async function sendDailyReport() {
  await turtleWalk(); 
  const stats = await query('SELECT SUM(balance_minor) as total FROM wallets');
  const msg = `Daily GTA Report: Total Assets = ₹${stats.rows[0].total / 100}`;
  console.log("Dispatching Telegram Report:", msg);
}
sendDailyReport();
