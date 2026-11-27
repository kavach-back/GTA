import { query } from '../db.js';

export async function updateMilestone(dealId, milestone, verified = false) {
  // Manual: AI mark nahi kar sakta bina evidence ke [8]
  await query(
    'INSERT INTO deal_events (deal_id, milestone, verified) VALUES (, , )',
    [dealId, milestone, verified]
  );
  console.log("Milestone reached:", milestone);
}
