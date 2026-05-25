'use client';

import { getAggregateMetrics, getMonthlySnapshots, getCategoryBreakdown, impactPrograms } from '@/lib/impact';

const categoryLabels: Record<string, string> = {
  education: 'Education',
  healthcare: 'Healthcare',
  community_development: 'Community Development',
  emergency_relief: 'Emergency Relief',
};

const categoryColors: Record<string, string> = {
  education: 'bg-blue-500',
  healthcare: 'bg-red-500',
  community_development: 'bg-green-500',
  emergency_relief: 'bg-orange-500',
};

export default function ImpactDashboardPage() {
  const metrics = getAggregateMetrics();
  const snapshots = getMonthlySnapshots();
  const breakdown = getCategoryBreakdown();

  const maxBeneficiaries = Math.max(...snapshots.map(s => s.beneficiaries));
  const maxFunds = Math.max(...snapshots.map(s => s.fundsDisbursed));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <h1 className="text-4xl font-bold mb-4">Impact Dashboard</h1>
          <p className="text-xl text-emerald-100 max-w-2xl">
            Measuring what matters. Real-time visibility into the social impact of every program we fund.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="max-w-7xl mx-auto px-4 -mt-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <MetricCard label="Total Beneficiaries" value={metrics.totalBeneficiaries.toLocaleString()} color="text-emerald-600" bg="bg-emerald-50" />
          <MetricCard label="Active Programs" value={metrics.activePrograms} color="text-blue-600" bg="bg-blue-50" />
          <MetricCard label="Budget Utilized" value={`${metrics.budgetUtilization}%`} color="text-purple-600" bg="bg-purple-50" />
          <MetricCard label="Total Disbursed" value={`$${(metrics.totalSpent / 1000).toFixed(0)}K`} color="text-orange-600" bg="bg-orange-50" />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Monthly Trends */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Monthly Impact Trends</h2>
            <div className="space-y-8">
              {/* Beneficiaries Chart */}
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-3">Beneficiaries Reached</h3>
                <div className="flex items-end gap-3 h-40">
                  {snapshots.map((s, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                      <span className="text-xs font-semibold text-gray-700">{s.beneficiaries}</span>
                      <div
                        className="w-full bg-emerald-500 rounded-t-lg transition-all"
                        style={{ height: `${(s.beneficiaries / maxBeneficiaries) * 140}px` }}
                      />
                      <span className="text-xs text-gray-500">{s.month.split(' ')[0]}</span>
                    </div>
                  ))}
                </div>
              </div>
              {/* Funds Disbursed Chart */}
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-3">Funds Disbursed ($K)</h3>
                <div className="flex items-end gap-3 h-40">
                  {snapshots.map((s, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2">
                      <span className="text-xs font-semibold text-gray-700">${(s.fundsDisbursed / 1000).toFixed(0)}K</span>
                      <div
                        className="w-full bg-purple-500 rounded-t-lg transition-all"
                        style={{ height: `${(s.fundsDisbursed / maxFunds) * 140}px` }}
                      />
                      <span className="text-xs text-gray-500">{s.month.split(' ')[0]}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Category Breakdown */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">By Category</h2>
            <div className="space-y-4">
              {Object.entries(breakdown).map(([cat, data]) => (
                <div key={cat}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="font-medium text-gray-700">{categoryLabels[cat] || cat}</span>
                    <span className="text-gray-500">{data.programs} programs</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`${categoryColors[cat] || 'bg-gray-500'} h-2 rounded-full`}
                      style={{ width: `${(data.budget / metrics.totalBudget) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-400 mt-0.5">
                    <span>${(data.budget / 1000).toFixed(0)}K</span>
                    <span>{data.beneficiaries.toLocaleString()} reached</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Program Metrics Table */}
        <div className="mt-8 bg-white rounded-xl shadow-sm border overflow-hidden">
          <div className="p-6 border-b">
            <h2 className="text-lg font-semibold text-gray-900">Program Performance</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="text-left py-3 px-4 font-medium">Program</th>
                  <th className="text-left py-3 px-4 font-medium">Category</th>
                  <th className="text-left py-3 px-4 font-medium">Status</th>
                  <th className="text-right py-3 px-4 font-medium">Budget</th>
                  <th className="text-right py-3 px-4 font-medium">Spent</th>
                  <th className="text-right py-3 px-4 font-medium">Utilization</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {impactPrograms.map(program => {
                  const pct = Math.round((program.budgetSpent / program.budget) * 100);
                  return (
                    <tr key={program.id} className="hover:bg-gray-50">
                      <td className="py-3 px-4 font-medium text-gray-900">{program.name}</td>
                      <td className="py-3 px-4 text-gray-500 capitalize">{program.category.replace('_', ' ')}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          program.status === 'active' ? 'bg-green-100 text-green-800' :
                          program.status === 'completed' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {program.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right text-gray-900">${program.budget.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right text-gray-900">${program.budgetSpent.toLocaleString()}</td>
                      <td className="py-3 px-4 text-right">
                        <span className={pct >= 90 ? 'text-red-600' : pct >= 50 ? 'text-yellow-600' : 'text-green-600'}>
                          {pct}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ label, value, color, bg }: { label: string; value: string | number; color: string; bg: string }) {
  return (
    <div className={`${bg} rounded-xl p-6 shadow-sm border border-gray-100`}>
      <div className={`text-3xl font-bold ${color}`}>{value}</div>
      <div className="text-sm text-gray-600 mt-1">{label}</div>
    </div>
  );
}
