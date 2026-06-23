// Payments — sensitive. Touching this should raise risk.
function chargeCard(card, amountCents) {
  if (amountCents <= 0) throw new Error("amount must be positive");
  return { id: `ch_${Date.now()}`, amountCents, last4: card.number.slice(-4), status: "succeeded" };
}

module.exports = { chargeCard };
