'use client';

import { useState } from 'react';
import { mockVolunteers, mockRoles, getVolunteerStats, tierInfo, type Volunteer, type VolunteerRole } from '@/lib/volunteer';

export default function VolunteerManagePage() {
  const [view, setView] = useState<'volunteers' | 'roles'>('volunteers');
  const stats = getVolunteerStats();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-16">
          <h1 className="text-4xl font-bold mb-4">Volunteer Coordination</h1>
          <p className="text-xl text-emerald-100 max-w-2xl">
            Our volunteers are the heart of every program. Manage, recognize, and grow our community of changemakers.
          </p>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard label="Total Volunteers" value={stats.total} />
            <StatCard label="Active" value={stats.active} color="text-green-600" />
            <StatCard label="Total Hours" value={stats.totalHours.toLocaleString()} color="text-emerald-600" />
            <StatCard label="Platinum" value={stats.byTier.platinum || 0} color="text-purple-600" />
          </div>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-2 mb-6">
          <TabButton active={view === 'volunteers'} onClick={() => setView('volunteers')}>
            Volunteers ({mockVolunteers.length})
          </TabButton>
          <TabButton active={view === 'roles'} onClick={() => setView('roles')}>
            Open Roles ({mockRoles.filter(r => r.status === 'open').length})
          </TabButton>
        </div>

        {view === 'volunteers' ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockVolunteers.map(volunteer => (
              <VolunteerCard key={volunteer.id} volunteer={volunteer} />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {mockRoles.map(role => (
              <RoleCard key={role.id} role={role} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// Sub-components
function StatCard({ label, value, color = 'text-gray-900' }: { label: string; value: number | string; color?: string }) {
  return (
    <div className="text-center">
      <div className={`text-2xl font-bold ${color}`}>{value}</div>
      <div className="text-xs text-gray-500 mt-0.5">{label}</div>
    </div>
  );
}

function TabButton({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
        active ? 'bg-emerald-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100 border'
      }`}
    >
      {children}
    </button>
  );
}

function VolunteerCard({ volunteer }: { volunteer: Volunteer }) {
  const tier = tierInfo[volunteer.tier];
  return (
    <div className="bg-white rounded-xl shadow-sm border p-5 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-gray-900">{volunteer.name}</h3>
          <p className="text-sm text-gray-500">{volunteer.location}</p>
        </div>
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${tier.color}`}>
          {tier.icon} {tier.label}
        </span>
      </div>

      <div className="space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-500">Hours</span>
          <span className="font-medium text-gray-900">{volunteer.totalHours}h</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Programs</span>
          <span className="font-medium text-gray-900">{volunteer.programsEnrolled.length}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Availability</span>
          <span className="font-medium text-gray-900 capitalize">{volunteer.availability.replace('_', ' ')}</span>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t flex flex-wrap gap-1.5">
        {volunteer.skills.map(skill => (
          <span key={skill} className="px-2 py-0.5 bg-gray-100 text-gray-700 rounded-full text-xs">
            {skill}
          </span>
        ))}
      </div>

      <div className="mt-3 flex gap-2">
        <button className="flex-1 px-3 py-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 rounded-lg hover:bg-emerald-100">
          Assign Role
        </button>
        <button className="flex-1 px-3 py-1.5 text-xs font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200">
          Contact
        </button>
      </div>
    </div>
  );
}

function RoleCard({ role }: { role: VolunteerRole }) {
  const fillPct = Math.round((role.slotsFilled / role.slots) * 100);
  return (
    <div className="bg-white rounded-xl shadow-sm border p-5">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-gray-900">{role.title}</h3>
          <p className="text-sm text-gray-500">{role.program} &middot; {role.location}</p>
        </div>
        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
          role.status === 'open' ? 'bg-green-100 text-green-800' :
          role.status === 'filled' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
        }`}>
          {role.status === 'open' ? `${role.slots - role.slotsFilled} open` : role.status}
        </span>
      </div>

      <div className="flex items-center gap-3 mb-3">
        <div className="flex-1 bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full ${fillPct >= 90 ? 'bg-red-500' : fillPct >= 50 ? 'bg-yellow-500' : 'bg-green-500'}`}
            style={{ width: `${fillPct}%` }}
          />
        </div>
        <span className="text-xs text-gray-500 w-12 text-right">{fillPct}%</span>
      </div>

      <div className="space-y-1.5 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-500">Commitment</span>
          <span className="text-gray-900">{role.commitment}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Starts</span>
          <span className="text-gray-900">{role.startDate}</span>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t flex flex-wrap gap-1.5">
        {role.skillsRequired.map(skill => (
          <span key={skill} className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-full text-xs">
            {skill}
          </span>
        ))}
      </div>

      {role.status === 'open' && (
        <button className="mt-3 w-full py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">
          Apply for Role
        </button>
      )}
    </div>
  );
}
