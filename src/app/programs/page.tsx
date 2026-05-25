import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Programs — Kyros Charitable Trust",
};

const programs = [
  {
    title: "Education & Youth Development",
    icon: "📚",
    desc: "We believe education is the most powerful lever for breaking the cycle of poverty. Our education programs span early childhood literacy, K-12 tutoring, STEM enrichment, scholarships for higher education, and vocational training for young adults entering the workforce.",
    stats: [
      { label: "Scholarships Awarded", value: "180+" },
      { label: "After-School Centers", value: "8" },
      { label: "Digital Literacy Graduates", value: "450+" },
    ],
  },
  {
    title: "Health & Wellness",
    icon: "🏥",
    desc: "Access to healthcare is a fundamental right. We operate community health clinics, fund mental health counseling services, run preventive care outreach programs, and partner with local hospitals to provide subsidized care for uninsured families.",
    stats: [
      { label: "Patient Visits/Year", value: "3,200+" },
      { label: "Community Clinics", value: "4" },
      { label: "Mental Health Sessions", value: "1,100+" },
    ],
  },
  {
    title: "Food Security & Nutrition",
    icon: "🌾",
    desc: "No one should go hungry. Our food security initiatives include community food banks, mobile meal delivery for seniors and homebound individuals, community garden projects, and nutrition education workshops that teach families how to prepare healthy meals on a budget.",
    stats: [
      { label: "Meals Distributed", value: "18,000+" },
      { label: "Community Gardens", value: "12" },
      { label: "Partner Food Banks", value: "6" },
    ],
  },
  {
    title: "Housing & Shelter",
    icon: "🏠",
    desc: "Stable housing is the foundation for everything else. We provide emergency shelter for families in crisis, transitional housing with wraparound support services, rent and utility assistance to prevent evictions, and home repair programs for low-income seniors and veterans.",
    stats: [
      { label: "Families Sheltered", value: "320+" },
      { label: "Rent Assistance Grants", value: "140+" },
      { label: "Home Repairs Completed", value: "85" },
    ],
  },
];

export default function ProgramsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">Our Programs</h1>
        <p className="text-gray-500 max-w-2xl mx-auto text-lg">
          Every program is built on three principles: measurable impact, community ownership,
          and long-term sustainability. We don&apos;t just give — we invest in human potential.
        </p>
      </div>

      <div className="space-y-16">
        {programs.map((program, idx) => (
          <section
            key={program.title}
            className={`flex flex-col ${idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 items-center`}
          >
            <div className="flex-1">
              <div className="text-4xl mb-3">{program.icon}</div>
              <h2 className="text-2xl font-bold mb-3">{program.title}</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">{program.desc}</p>
              <div className="grid grid-cols-3 gap-4">
                {program.stats.map((stat) => (
                  <div key={stat.label} className="text-center p-3 bg-emerald-50 rounded-lg">
                    <div className="text-xl font-bold text-emerald-700">{stat.value}</div>
                    <div className="text-xs text-gray-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      <div className="text-center mt-20 p-10 bg-emerald-700 text-white rounded-2xl">
        <h2 className="text-2xl font-bold mb-3">Support a Program</h2>
        <p className="text-emerald-100 mb-6">
          Choose a focus area and make a targeted donation. 100% of program-designated funds go directly to that program.
        </p>
        <Link
          href="/donate"
          className="inline-block px-8 py-3 bg-white text-emerald-700 rounded-lg font-semibold hover:bg-emerald-50 transition-colors"
        >
          Donate Now
        </Link>
      </div>
    </div>
  );
}
