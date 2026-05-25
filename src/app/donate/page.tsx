import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donate — Kyros Charitable Trust",
};

const tiers = [
  { name: "Supporter", amount: "$25", desc: "Provides a week of meals for a family in need." },
  { name: "Advocate", amount: "$50", desc: "Funds a month of after-school tutoring for one student." },
  { name: "Champion", amount: "$100", desc: "Covers a health clinic visit for an uninsured patient." },
  { name: "Guardian", amount: "$250", desc: "Sponsors a scholarship for one semester of vocational training." },
  { name: "Pillar", amount: "$500", desc: "Supports emergency shelter for a family for one month." },
  { name: "Visionary", amount: "$1,000", desc: "Seeds a new community garden serving 50+ families." },
];

export default function DonatePage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Make a Donation</h1>
        <p className="text-gray-500 max-w-2xl mx-auto text-lg">
          Every contribution is tracked, reported, and deployed with full transparency.
          See exactly where your money goes.
        </p>
      </div>

      {/* Donation Tiers */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-center mb-8">Choose Your Impact</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className="p-6 border border-gray-200 rounded-xl text-center hover:border-emerald-300 hover:shadow-md transition-all"
            >
              <div className="text-3xl font-bold text-emerald-700 mb-1">{tier.amount}</div>
              <div className="text-sm font-semibold text-gray-600 mb-2">{tier.name}</div>
              <p className="text-sm text-gray-400">{tier.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How Funds Are Used */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-center mb-8">Where Your Money Goes</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
          {[
            { pct: "76%", label: "Programs", color: "bg-emerald-100" },
            { pct: "12%", label: "Admin", color: "bg-teal-100" },
            { pct: "8%", label: "Fundraising", color: "bg-blue-100" },
            { pct: "4%", label: "Reserve", color: "bg-gray-100" },
          ].map((item) => (
            <div key={item.label} className={`${item.color} p-6 rounded-xl`}>
              <div className="text-3xl font-bold text-gray-800">{item.pct}</div>
              <div className="text-sm text-gray-600 mt-1">{item.label}</div>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-gray-400 mt-4">
          Admin overhead under 12%. Industry average is 20-25%.
        </p>
      </section>

      {/* Donation Form Placeholder */}
      <section className="max-w-lg mx-auto bg-gray-50 p-8 rounded-xl text-center">
        <h2 className="text-xl font-bold mb-3">Donation Portal Coming Soon</h2>
        <p className="text-gray-500 mb-6">
          Our secure donation system (Stripe + automated tax receipts) is under active development.
          In the meantime, please contact us to make a contribution.
        </p>
        <a
          href="mailto:donate@kyrostrust.org"
          className="inline-block px-8 py-3 bg-emerald-700 text-white rounded-lg font-semibold hover:bg-emerald-800 transition-colors"
        >
          Email: donate@kyrostrust.org
        </a>
      </section>
    </div>
  );
}
