import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Volunteer — Kyros Charitable Trust",
};

export default function VolunteerPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Volunteer With Us</h1>
        <p className="text-gray-500 max-w-2xl mx-auto text-lg">
          Join 250+ volunteers making a direct impact in their communities.
        </p>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {[
          { title: "Tutor & Mentor", icon: "📚", desc: "Support students in after-school programs. 2-4 hours/week." },
          { title: "Community Health", icon: "🏥", desc: "Assist at health clinics and outreach events. Flexible scheduling." },
          { title: "Food Distribution", icon: "🌾", desc: "Help at food banks and meal delivery routes. Weekends available." },
          { title: "Build & Repair", icon: "🏠", desc: "Home repair projects for seniors and veterans. No experience needed." },
          { title: "Fundraising Events", icon: "🎯", desc: "Organize and staff community fundraisers and awareness campaigns." },
          { title: "Skills-Based", icon: "💻", desc: "Pro bono legal, design, tech, or marketing support for our programs." },
        ].map((opp) => (
          <div key={opp.title} className="p-6 border border-gray-200 rounded-xl text-center">
            <div className="text-3xl mb-3">{opp.icon}</div>
            <h3 className="font-semibold mb-1">{opp.title}</h3>
            <p className="text-sm text-gray-400">{opp.desc}</p>
          </div>
        ))}
      </section>

      <div className="max-w-lg mx-auto bg-emerald-50 p-8 rounded-xl text-center">
        <h2 className="text-xl font-bold mb-3">Volunteer Portal Coming Soon</h2>
        <p className="text-gray-500 mb-6">
          Our volunteer coordination system is under active development. Sign up via email to get notified when it launches.
        </p>
        <Link
          href="mailto:volunteer@kyrostrust.org"
          className="inline-block px-8 py-3 bg-emerald-700 text-white rounded-lg font-semibold hover:bg-emerald-800 transition-colors"
        >
          Email: volunteer@kyrostrust.org
        </Link>
      </div>
    </div>
  );
}
