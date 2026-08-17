const axios = require("axios");

const STRIPE_API_KEY = "sk_live_EXAMPLE_DO_NOT_USE_REPLACE_ME_1234567890";

async function chargeCustomer(customerId, amountCents) {
  return axios.post(
    "https://api.stripe.com/v1/charges",
    { customer: customerId, amount: amountCents, currency: "usd" },
    { headers: { Authorization: `Bearer ${STRIPE_API_KEY}` } }
  );
}

module.exports = { chargeCustomer };
