import { calculateSettlement } from '../modules/finance.js';

async function runMockDeal() {
  const orderValue = 1000000; // 10 Lakh
  const settlement = calculateSettlement(orderValue);
  
  console.log("--- Mock Deal Test ---");
  console.log("Order Value:", orderValue);
  console.log("Buyer Pays (with 3% commission):", settlement.buyerPays);
  console.log("Seller Advance (30%):", settlement.advanceToSeller);
  console.log("Final Settlement (70% - 3% comm):", settlement.finalToSeller);
  console.log("Platform Revenue:", settlement.platformRevenue);
  
  if (settlement.platformRevenue === 60000) {
    console.log("SUCCESS: Mock deal math matches unit test requirements!");
  } else {
    console.log("FAIL: Math mismatch.");
  }
}

runMockDeal();
