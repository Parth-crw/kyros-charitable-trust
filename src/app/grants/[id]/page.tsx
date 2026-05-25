import { mockGrants, type Grant } from '@/lib/grants';
import Link from 'next/link';

// In a real app, this would be fetched from an API
// For now, we use the mock data with ID-based lookup

const statusColors: Record<Grant['status'], string> = {
  draft: 'bg-gray-100 text-gray-800',
  submitted: 'bg-blue-100 text-blue-800', 
  under_review: 'bg-yellow-100 text-yellow-800',
  approved: 'bg-green-100 text-green-800',
  rejected: 'bg-red-100 text-red-800',
  disbursed: 'bg-purple-100 text-purple-800',
};

const statusLabels: Record<Grant['status'], string> = {
  draft: 'Draft',
  submitted: 'Submitted',
  under_review: 'Under Review',
  approved: 'Approved',
  rejected: 'Rejected',
  disbursed: 'Disbursed',
};

export default function GrantDetailPage({ params }: { params: { id: string } }) {
  const grant = mockGrants.find(g => g.id === params.id);

  if (!grant) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Grant Not Found</h1>
          <p className="text-gray-600 mb-4">The grant {`"${params.id}"`} does not exist.</p>
          <Link href="/grants" className="text-emerald-600 hover:underline">
            &larr; Back to Grants
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <Link href="/grants" className="text-sm text-gray-500 hover:text-gray-700 mb-2 inline-block">
            &larr; Back to Grants
          </Link>
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{grant.title}</h1>
              <p className="text-gray-600">{grant.organization}</p>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[grant.status]}`}>
              {statusLabels[grant.status]}
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Description */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">Description</h2>
              <p className="text-gray-600 leading-relaxed">{grant.description}</p>
            </div>

            {/* Progress */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Progress</h2>
              <div className="flex items-center gap-4">
                <div className="flex-1 bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-emerald-500 h-3 rounded-full transition-all"
                    style={{ width: `${grant.progress}%` }}
                  />
                </div>
                <span className="text-sm font-semibold text-gray-700">{grant.progress}%</span>
              </div>
            </div>

            {/* Impact Metrics */}
            {grant.impactMetrics && grant.impactMetrics.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Impact Metrics</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {grant.impactMetrics.map((metric, idx) => (
                    <div key={idx} className="bg-emerald-50 rounded-lg p-4">
                      <div className="text-2xl font-bold text-emerald-700">
                        {metric.value.toLocaleString()} <span className="text-sm font-normal text-emerald-600">{metric.unit}</span>
                      </div>
                      <div className="text-sm text-gray-600 mt-1">{metric.label}</div>
                      <div className="mt-2">
                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                          <span>vs Target ({metric.target.toLocaleString()})</span>
                          <span>{Math.round((metric.value / metric.target) * 100)}%</span>
                        </div>
                        <div className="w-full bg-emerald-200 rounded-full h-1.5">
                          <div
                            className="bg-emerald-600 h-1.5 rounded-full"
                            style={{ width: `${Math.min(100, (metric.value / metric.target) * 100)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Grant Details */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Details</h2>
              <dl className="space-y-3">
                <div>
                  <dt className="text-xs font-medium text-gray-500 uppercase">Grant ID</dt>
                  <dd className="text-sm text-gray-900">{grant.id}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-gray-500 uppercase">Amount</dt>
                  <dd className="text-sm font-semibold text-emerald-600">${grant.amount.toLocaleString()}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium text-gray-500 uppercase">Category</dt>
                  <dd className="text-sm text-gray-900 capitalize">{grant.category.replace('_', ' ')}</dd>
                </div>
                {grant.submittedAt && (
                  <div>
                    <dt className="text-xs font-medium text-gray-500 uppercase">Submitted</dt>
                    <dd className="text-sm text-gray-900">{grant.submittedAt}</dd>
                  </div>
                )}
                {grant.decidedAt && (
                  <div>
                    <dt className="text-xs font-medium text-gray-500 uppercase">Decided</dt>
                    <dd className="text-sm text-gray-900">{grant.decidedAt}</dd>
                  </div>
                )}
                {grant.disbursedAt && (
                  <div>
                    <dt className="text-xs font-medium text-gray-500 uppercase">Disbursed</dt>
                    <dd className="text-sm text-gray-900">{grant.disbursedAt}</dd>
                  </div>
                )}
              </dl>
            </div>

            {/* Actions */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Actions</h2>
              <div className="space-y-3">
                {grant.status === 'draft' && (
                  <button className="w-full text-left px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700">
                    Submit for Review
                  </button>
                )}
                {grant.status === 'under_review' && (
                  <>
                    <button className="w-full text-left px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700">
                      Approve Grant
                    </button>
                    <button className="w-full text-left px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700">
                      Reject Grant
                    </button>
                  </>
                )}
                {grant.status === 'approved' && (
                  <button className="w-full text-left px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700">
                    Mark as Disbursed
                  </button>
                )}
                <button className="w-full text-left px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200">
                  Download Report
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
