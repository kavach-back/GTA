export function negotiate(offer, floorPrice) {
  // Manual Rule: AI kabhi floor price reveal nahi karega [7]
  if (offer >= floorPrice * 1.05) return "Accept";
  if (offer >= floorPrice) return "Counter: 1.02x current offer";
  return "Counter: Reject - Too low";
}
