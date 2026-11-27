export function calculateSettlement(orderValue) {
  const buyerCommission = orderValue * 0.03;
  const sellerCommission = orderValue * 0.03;
  
  return {
    buyerPays: orderValue + buyerCommission,
    advanceToSeller: orderValue * 0.30,
    finalToSeller: (orderValue * 0.70) - sellerCommission,
    platformRevenue: buyerCommission + sellerCommission
  };
}
