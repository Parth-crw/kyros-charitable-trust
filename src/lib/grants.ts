/**
 * Grant Management Data Layer
 * Types and mock data for the Kyros Charitable Trust grant-making platform.
 */

export interface Grant {
  id: string;
  title: string;
  description: string;
  organization: string;
  amount: number;
  status: 'draft' | 'submitted' | 'under_review' | 'approved' | 'rejected' | 'disbursed';
  category: 'community_development' | 'education' | 'healthcare' | 'environment' | 'arts_culture' | 'emergency_relief';
  submittedAt?: string;
  reviewedAt?: string;
  decidedAt?: string;
  disbursedAt?: string;
  progress: number; // 0-100
  impactMetrics?: ImpactMetric[];
}

export interface ImpactMetric {
  label: string;
  value: number;
  unit: string;
  target: number;
}

export interface GrantApplication {
  organization: string;
  contactName: string;
  contactEmail: string;
  grantTitle: string;
  category: Grant['category'];
  amountRequested: number;
  projectSummary: string;
  timeline: string;
  budget: string;
}

export const grantCategories = [
  { value: 'community_development', label: 'Community Development', icon: '🏘️' },
  { value: 'education', label: 'Education', icon: '📚' },
  { value: 'healthcare', label: 'Healthcare', icon: '🏥' },
  { value: 'environment', label: 'Environment', icon: '🌿' },
  { value: 'arts_culture', label: 'Arts & Culture', icon: '🎨' },
  { value: 'emergency_relief', label: 'Emergency Relief', icon: '🆘' },
] as const;

export const mockGrants: Grant[] = [
  {
    id: 'GRT-001',
    title: 'Youth Digital Literacy Program',
    description: 'Equipping underserved youth with essential digital skills through after-school workshops and mentorship.',
    organization: 'Bridge Education Foundation',
    amount: 25000,
    status: 'approved',
    category: 'education',
    submittedAt: '2026-01-15',
    reviewedAt: '2026-02-01',
    decidedAt: '2026-02-10',
    disbursedAt: '2026-02-15',
    progress: 65,
    impactMetrics: [
      { label: 'Students Enrolled', value: 120, unit: 'students', target: 200 },
      { label: 'Workshops Delivered', value: 18, unit: 'workshops', target: 24 },
      { label: 'Completion Rate', value: 88, unit: '%', target: 90 },
    ],
  },
  {
    id: 'GRT-002',
    title: 'Community Health Clinic Renovation',
    description: 'Renovating and equipping a community health clinic to serve low-income families in the Northern Corridor.',
    organization: 'Northern Health Alliance',
    amount: 50000,
    status: 'disbursed',
    category: 'healthcare',
    submittedAt: '2026-01-05',
    reviewedAt: '2026-01-20',
    decidedAt: '2026-01-30',
    disbursedAt: '2026-02-05',
    progress: 100,
    impactMetrics: [
      { label: 'Patients Served', value: 1500, unit: 'patients', target: 1500 },
      { label: 'Services Offered', value: 12, unit: 'services', target: 10 },
    ],
  },
  {
    id: 'GRT-003',
    title: 'Clean Water Access Initiative',
    description: 'Installing community water filtration systems in rural villages without reliable clean water access.',
    organization: 'Water for All',
    amount: 35000,
    status: 'under_review',
    category: 'community_development',
    submittedAt: '2026-02-20',
    progress: 30,
  },
  {
    id: 'GRT-004',
    title: 'Urban Green Spaces Project',
    description: 'Creating and maintaining community gardens and green spaces in urban neighborhoods with limited park access.',
    organization: 'Green City Collective',
    amount: 15000,
    status: 'submitted',
    category: 'environment',
    submittedAt: '2026-03-01',
    progress: 10,
  },
  {
    id: 'GRT-005',
    title: 'Emergency Flood Relief Package',
    description: 'Providing emergency shelter, food, and medical supplies to communities affected by seasonal flooding.',
    organization: 'Rapid Response Network',
    amount: 75000,
    status: 'approved',
    category: 'emergency_relief',
    submittedAt: '2026-02-28',
    reviewedAt: '2026-03-01',
    decidedAt: '2026-03-02',
    progress: 90,
    impactMetrics: [
      { label: 'Families Assisted', value: 450, unit: 'families', target: 500 },
      { label: 'Relief Kits Distributed', value: 430, unit: 'kits', target: 500 },
    ],
  },
  {
    id: 'GRT-006',
    title: 'Traditional Arts Preservation',
    description: 'Documenting and preserving traditional arts, crafts, and music of indigenous communities through community workshops.',
    organization: 'Heritage Keepers',
    amount: 10000,
    status: 'draft',
    category: 'arts_culture',
    progress: 5,
  },
];

export function getGrantStats() {
  const total = mockGrants.length;
  const byStatus: Record<string, number> = {};
  let totalApproved = 0;
  let totalDisbursed = 0;
  let totalRequested = 0;

  for (const g of mockGrants) {
    byStatus[g.status] = (byStatus[g.status] || 0) + 1;
    totalRequested += g.amount;
    if (g.status === 'approved') totalApproved += g.amount;
    if (g.status === 'disbursed') totalDisbursed += g.amount;
  }

  return { total, byStatus, totalRequested, totalApproved, totalDisbursed };
}

export function getGrantsByStatus(status: Grant['status']) {
  return mockGrants.filter(g => g.status === status);
}

export function getGrantsByCategory(category: Grant['category']) {
  return mockGrants.filter(g => g.category === category);
}
