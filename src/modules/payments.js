import Razorpay from 'razorpay';

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_SECRET
});

export async function createPaymentOrder(dealId, amount) {
  // Agar LIVE_PAYMENTS false hai, toh mock mode hi chalega [1]
  if (process.env.LIVE_PAYMENTS !== 'true') {
    console.log("Mock Payment for Deal:", dealId);
    return { status: 'mock_success', dealId };
  }

  // Razorpay Order Creation
  return await razorpay.orders.create({
    amount: amount, 
    currency: 'INR',
    receipt: dealId
  });
}
