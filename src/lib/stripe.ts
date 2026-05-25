import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "sk_test_placeholder", {
  apiVersion: "2026-04-22.dahlia",
});

export { stripe };

/** Format cents to dollars */
export function formatAmount(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}

/** Generate IRS-compliant donation receipt */
export function generateReceipt(params: {
  donorName: string;
  donorEmail: string;
  amount: number; // in cents
  donationId: string;
  date: Date;
  isRecurring: boolean;
}): string {
  const { donorName, donorEmail, amount, donationId, date, isRecurring } = params;
  const orgName = "Kyros Charitable Trust";
  const ein = "XX-XXXXXXX"; // placeholder — replace with actual EIN

  return [
    `========================================`,
    `       TAX RECEIPT — DONATION`,
    `========================================`,
    ``,
    `Organization: ${orgName}`,
    `EIN: ${ein}`,
    `501(c)(3) Nonprofit Organization`,
    ``,
    `Donor: ${donorName}`,
    `Email: ${donorEmail}`,
    `Date: ${date.toISOString().split("T")[0]}`,
    `Donation ID: ${donationId}`,
    `Amount: ${formatAmount(amount)}`,
    `Type: ${isRecurring ? "Recurring Monthly" : "One-Time"}`,
    ``,
    `No goods or services were provided in exchange for this contribution.`,
    `This donation is tax-deductible to the fullest extent allowed by law.`,
    ``,
    `Please retain this receipt for your tax records.`,
    `========================================`,
  ].join("\n");
}
