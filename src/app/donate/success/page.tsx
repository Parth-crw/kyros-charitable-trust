import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank You — Kyros Charitable Trust",
};

export default function DonationSuccessPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <div className="text-6xl mb-6">❤️</div>
      <h1 className="text-4xl font-bold mb-4">Thank You for Your Generosity!</h1>
      <p className="text-gray-500 text-lg mb-8">
        Your donation has been processed securely. A tax receipt will be emailed to you shortly.
      </p>
      <p className="text-gray-400 text-sm mb-10">
        Kyros Charitable Trust is a 501(c)(3) nonprofit organization.
        Your contribution is tax-deductible to the fullest extent allowed by law.
      </p>
      <div className="flex gap-4 justify-center">
        <Link
          href="/"
          className="px-6 py-3 bg-emerald-700 text-white rounded-lg font-semibold hover:bg-emerald-800 transition-colors"
        >
          Back to Home
        </Link>
        <Link
          href="/programs"
          className="px-6 py-3 border-2 border-emerald-700 text-emerald-700 rounded-lg font-semibold hover:bg-emerald-700 hover:text-white transition-colors"
        >
          See Our Programs
        </Link>
      </div>
    </div>
  );
}
