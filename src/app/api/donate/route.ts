import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";

export async function POST(request: NextRequest) {
  try {
    const { amount, tier, isRecurring } = await request.json();

    // Validate amount (minimum $1.00 = 100 cents)
    const amountCents = Math.round(Number(amount) * 100);
    if (isNaN(amountCents) || amountCents < 100) {
      return NextResponse.json(
        { error: "Minimum donation is $1.00" },
        { status: 400 }
      );
    }

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      mode: isRecurring ? "subscription" : "payment",
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `Donation — ${tier || "General"}`,
              description: `Tax-deductible donation to Kyros Charitable Trust (501(c)(3))`,
            },
            unit_amount: amountCents,
            ...(isRecurring && {
              recurring: { interval: "month" as const },
            }),
          },
          quantity: 1,
        },
      ],
      metadata: {
        tier: tier || "general",
        donationType: isRecurring ? "recurring" : "one-time",
      },
      customer_creation: "always",
      payment_intent_data: {
        receipt_email: undefined, // Stripe handles receipts; we supplement with tax receipts
      },
      success_url: `${request.nextUrl.origin}/donate/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${request.nextUrl.origin}/donate`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe session error:", error);
    return NextResponse.json(
      { error: "Failed to create donation session" },
      { status: 500 }
    );
  }
}
