export async function createPaymentOrder(dealId, amount) {
  // Section 6.8: Idempotent payments
  console.log("Mock Payment created for Deal:", dealId, "Amount:", amount);
  return { status: 'mock_success', dealId };
}
