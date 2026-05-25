import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About — Kyros Charitable Trust",
};

const values = [
  {
    title: "Transparency",
    desc: "Every dollar is tracked. Every impact is measured. Our financials and outcomes are published quarterly.",
  },
  {
    title: "Community-Led",
    desc: "Programs are designed with — not for — the communities we serve. Local leadership drives every initiative.",
  },
  {
    title: "Sustainable Impact",
    desc: "We invest in systems, not symptoms. Every program has a 3-year sustainability plan before launch.",
  },
  {
    title: "Data-Driven",
    desc: "Rigorous M&E frameworks, real-time dashboards, and independent audits ensure we deliver what we promise.",
  },
];

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold mb-4">About Kyros Charitable Trust</h1>
        <p className="text-gray-500 max-w-2xl mx-auto text-lg">
          A 501(c)(3) nonprofit organization and Kyros Ventures subsidiary dedicated to
          transparent, data-driven philanthropy.
        </p>
      </div>

      {/* Mission */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        <div className="bg-emerald-50 p-8 rounded-xl">
          <h2 className="text-2xl font-bold mb-3">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">
            To empower underserved communities through transparent, sustainable, and
            community-led philanthropic programs in education, health, food security, and housing.
          </p>
        </div>
        <div className="bg-teal-50 p-8 rounded-xl">
          <h2 className="text-2xl font-bold mb-3">Our Vision</h2>
          <p className="text-gray-600 leading-relaxed">
            A world where every community has the resources, agency, and infrastructure
            to build its own thriving future — and where every donor can see exactly how
            their contribution creates change.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold text-center mb-10">Our Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {values.map((v) => (
            <div key={v.title} className="p-6 border border-gray-200 rounded-xl">
              <h3 className="text-xl font-semibold mb-2">{v.title}</h3>
              <p className="text-gray-500">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How We Work */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold text-center mb-10">How We Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              step: "1",
              title: "Identify",
              desc: "Partner with community leaders to surface the most pressing needs and viable solutions.",
            },
            {
              step: "2",
              title: "Fund",
              desc: "Deploy grants through a transparent, criteria-driven process with clear milestones.",
            },
            {
              step: "3",
              title: "Measure",
              desc: "Track outcomes with real-time dashboards, independent audits, and beneficiary feedback loops.",
            },
          ].map((item) => (
            <div key={item.step} className="text-center p-6">
              <div className="w-12 h-12 bg-emerald-700 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                {item.step}
              </div>
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-gray-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Governance */}
      <section className="bg-gray-50 p-8 rounded-xl">
        <h2 className="text-2xl font-bold mb-4">Governance & Transparency</h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          Kyros Charitable Trust operates under a volunteer Board of Trustees with expertise
          in nonprofit management, finance, law, and community development. We publish:
        </p>
        <ul className="list-disc list-inside text-gray-600 space-y-1 ml-2">
          <li>Annual audited financial statements</li>
          <li>IRS Form 990 (publicly available)</li>
          <li>Quarterly impact reports with program-level outcome data</li>
          <li>Administrative overhead ratio (target: &lt;12%)</li>
        </ul>
      </section>
    </div>
  );
}
