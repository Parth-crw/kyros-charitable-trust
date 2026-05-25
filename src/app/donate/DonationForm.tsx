"use client";

import { useState } from "react";

const TIERS = [
  { name: "Supporter", amount: 25, desc: "A week of meals for a family." },
  { name: "Advocate", amount: 50, desc: "A month of tutoring for one student." },
  { name: "Champion", amount: 100, desc: "A health clinic visit." },
  { name: "Guardian", amount: 250, desc: "One semester vocational scholarship." },
  { name: "Pillar", amount: 500, desc: "Emergency shelter for one month." },
  { name: "Visionary", amount: 1000, desc: "A new community garden." },
];

export default function DonationForm() {
  const [selectedTier, setSelectedTier] = useState<string | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [isRecurring, setIsRecurring] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const amount = selectedTier
    ? TIERS.find((t) => t.name === selectedTier)?.amount || 0
    : parseFloat(customAmount) || 0;

  const handleDonate = async () => {
    if (amount < 1) {
      setError("Minimum donation is $1.00");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/donate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount,
          tier: selectedTier || "custom",
          isRecurring,
        }),
      });

      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || "Something went wrong");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto">
      {/* Tier Selection */}
      <div className="grid grid-cols-3 gap-2 mb-6">
        {TIERS.map((tier) => (
          <button
            key={tier.name}
            onClick={() => {
              setSelectedTier(tier.name);
              setCustomAmount("");
            }}
            className={`p-3 rounded-lg border text-center transition-all text-sm ${
              selectedTier === tier.name
                ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                : "border-gray-200 hover:border-emerald-300"
            }`}
          >
            <div className="font-bold">${tier.amount}</div>
            <div className="text-xs text-gray-500">{tier.name}</div>
          </button>
        ))}
      </div>

      {/* Custom Amount */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Custom Amount
        </label>
        <div className="relative">
          <span className="absolute left-3 top-2.5 text-gray-400">$</span>
          <input
            type="number"
            min="1"
            step="1"
            value={customAmount}
            onChange={(e) => {
              setCustomAmount(e.target.value);
              setSelectedTier(null);
            }}
            placeholder="Enter amount"
            className="w-full pl-8 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
          />
        </div>
      </div>

      {/* Recurring Toggle */}
      <label className="flex items-center gap-2 mb-6 cursor-pointer">
        <input
          type="checkbox"
          checked={isRecurring}
          onChange={(e) => setIsRecurring(e.target.checked)}
          className="w-4 h-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
        />
        <span className="text-sm text-gray-600">Make this a monthly donation</span>
      </label>

      {/* Error */}
      {error && (
        <div className="mb-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* Submit */}
      <button
        onClick={handleDonate}
        disabled={loading || amount < 1}
        className="w-full py-3 bg-emerald-700 text-white rounded-lg font-semibold hover:bg-emerald-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {loading
          ? "Redirecting to Stripe..."
          : `Donate ${amount > 0 ? `$${amount}` : ""}${isRecurring ? "/month" : ""}`}
      </button>
    </div>
  );
}
