import PgBoss from 'pg-boss';
import 'dotenv/config';

const boss = new PgBoss(process.env.DATABASE_URL);

export async function startQueue() {
  await boss.start();
  await boss.work('discover_buyers', async (job) => {
    console.log("Processing discovery for:", job.data.productId);
  });
}
