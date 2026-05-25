import Link from "next/link";

const stats = [
  { value: "4,287+", label: "Beneficiaries Served" },
  { value: "$540K", label: "Funds Deployed" },
  { value: "12", label: "Active Programs" },
  { value: "250+", label: "Volunteers" },
];

const programs = [
  {
    title: "Education",
    desc: "Scholarships, after-school tutoring, digital literacy, and vocational training for underserved youth.",
    icon: "📚",
  },
  {
    title: "Health & Wellness",
    desc: "Community health clinics, mental health support, nutrition programs, and preventive care outreach.",
    icon: "🏥",
  },
  {
    title: "Food Security",
    desc: "Food banks, community gardens, meal delivery for seniors, and sustainable agriculture initiatives.",
    icon: "🌾",
  },
  {
    title: "Housing",
    desc: "Emergency shelter, transitional housing, rent assistance, and home repair programs.",
    icon: "🏠",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-700 text-white">
        <div className="max-w-6xl mx-auto px-4 py-24 text-center">
          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Empowering Communities<br />
            <span className="text-emerald-200">Through Transparent Philanthropy</span>
          </h1>
          <p className="text-xl text-emerald-100 max-w-2xl mx-auto mb-10">
            Kyros Charitable Trust connects donors to causes, measures real-world impact,
            and builds sustainable programs across education, health, food security, and housing.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/donate"
              className="px-8 py-3 bg-white text-emerald-700 rounded-lg font-semibold hover:bg-emerald-50 transition-colors"
            >
              Make a Donation
            </Link>
            <Link
              href="/programs"
              className="px-8 py-3 border-2 border-white/30 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Our Programs
            </Link>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="max-w-6xl mx-auto px-4 -mt-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-xl shadow-lg p-6 text-center border border-gray-100"
            >
              <div className="text-3xl font-bold text-emerald-700">{stat.value}</div>
              <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Programs */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-4">Our Focus Areas</h2>
        <p className="text-gray-500 text-center mb-12 max-w-xl mx-auto">
          Every program is designed for measurable impact, community ownership, and long-term sustainability.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {programs.map((program) => (
            <div
              key={program.title}
              className="p-6 rounded-xl border border-gray-200 hover:border-emerald-300 hover:shadow-md transition-all"
            >
              <div className="text-3xl mb-3">{program.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{program.title}</h3>
              <p className="text-gray-500">{program.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-emerald-50 py-20">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-gray-600 mb-8">
            Every dollar is tracked. Every impact is measured. Join us in building stronger communities.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/donate"
              className="px-8 py-3 bg-emerald-700 text-white rounded-lg font-semibold hover:bg-emerald-800 transition-colors"
            >
              Donate Now
            </Link>
            <Link
              href="/volunteer"
              className="px-8 py-3 border-2 border-emerald-700 text-emerald-700 rounded-lg font-semibold hover:bg-emerald-700 hover:text-white transition-colors"
            >
              Volunteer
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
