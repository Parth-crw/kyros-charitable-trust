'use client';

import { useState } from 'react';
import Link from 'next/link';
import { mockGrants, grantCategories, getGrantStats, type Grant } from '@/lib/grants';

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

export default function GrantsPage() {
  const [statusFilter, setStatusFilter] = useState<Grant['status'] | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const stats = getGrantStats();
  const filtered = mockGrants.filter(g => {
    if (statusFilter !== 'all' && g.status !== statusFilter) return false;
    if (categoryFilter !== 'all' && g.category !== categoryFilter) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <h1 className="text-4xl font-bold mb-4">Grant Management Portal</h1>
          <p className="text-xl text-emerald-100 max-w-2xl">
            Empowering community organizations through transparent, efficient grant-making.
            Track applications, review proposals, and measure impact — all in one place.
          </p>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <StatCard label="Total Grants" value={stats.total} />
            <StatCard label="Under Review" value={stats.byStatus.under_review || 0} color="text-yellow-600" />
            <StatCard label="Approved" value={stats.byStatus.approved || 0} color="text-green-600" />
            <StatCard label="Disbursed" value={stats.byStatus.disbursed || 0} color="text-purple-600" />
            <StatCard label="Total Funding" value={`$${(stats.totalRequested / 1000).toFixed(0)}K`} color="text-emerald-600" />
          </div>
        </div>
      </div>

      {/* Filters & Grants List */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-4 mb-8">
          {/* Status Filter */}
          <div className="flex flex-wrap gap-2">
            <FilterPill active={statusFilter === 'all'} onClick={() => setStatusFilter('all')}>
              All Statuses
            </FilterPill>
            {Object.entries(statusLabels).map(([key, label]) => (
              <FilterPill
                key={key}
                active={statusFilter === key}
                onClick={() => setStatusFilter(key as Grant['status'])}
              >
                {label}
              </FilterPill>
            ))}
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 ml-auto">
            <FilterPill active={categoryFilter === 'all'} onClick={() => setCategoryFilter('all')}>
              All Categories
            </FilterPill>
            {grantCategories.map(cat => (
              <FilterPill
                key={cat.value}
                active={categoryFilter === cat.value}
                onClick={() => setCategoryFilter(cat.value)}
              >
                {cat.icon} {cat.label}
              </FilterPill>
            ))}
          </div>
        </div>

        {/* Grant Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(grant => (
            <Link
              key={grant.id}
              href={`/grants/${grant.id}`}
              className="block bg-white rounded-xl shadow-sm border hover:shadow-md transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[grant.status]}`}>
                    {statusLabels[grant.status]}
                  </span>
                  <span className="text-sm font-semibold text-emerald-600">
                    ${(grant.amount / 1000).toFixed(0)}K
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{grant.title}</h3>
                <p className="text-sm text-gray-500 mb-3">{grant.organization}</p>
                <p className="text-sm text-gray-600 line-clamp-2">{grant.description}</p>

                {/* Progress Bar */}
                {grant.progress > 0 && (
                  <div className="mt-4">
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>Progress</span>
                      <span>{grant.progress}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-emerald-500 h-2 rounded-full transition-all"
                        style={{ width: `${grant.progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-500">
            <p className="text-lg">No grants match your filters.</p>
            <button
              onClick={() => { setStatusFilter('all'); setCategoryFilter('all'); }}
              className="mt-2 text-emerald-600 hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function StatCard({ label, value, color = 'text-gray-900' }: { label: string; value: number | string; color?: string }) {
  return (
    <div className="text-center">
      <div className={`text-2xl font-bold ${color}`}>{value}</div>
      <div className="text-xs text-gray-500 mt-0.5">{label}</div>
    </div>
  );
}

function FilterPill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
        active
          ? 'bg-emerald-600 text-white'
          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
      }`}
    >
      {children}
    </button>
  );
}
