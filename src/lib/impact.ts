/**
 * Impact Measurement & Analytics Data Layer
 * Kyros Charitable Trust — tracking social impact across all programs.
 */

export interface ImpactProgram {
  id: string;
  name: string;
  category: string;
  status: 'active' | 'completed' | 'planned';
  startDate: string;
  endDate?: string;
  budget: number;
  budgetSpent: number;
  metrics: ImpactMetric[];
}

export interface ImpactMetric {
  id: string;
  label: string;
  value: number;
  target: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  changePercent: number;
  period: 'monthly' | 'quarterly' | 'annual';
}

export interface MonthlySnapshot {
  month: string;
  beneficiaries: number;
  programs: number;
  volunteers: number;
  fundsDisbursed: number;
}

export const impactPrograms: ImpactProgram[] = [
  {
    id: 'IMP-001',
    name: 'Youth Digital Literacy',
    category: 'education',
    status: 'active',
    startDate: '2026-01-01',
    budget: 25000,
    budgetSpent: 16250,
    metrics: [
      { id: 'm1', label: 'Students Enrolled', value: 120, target: 200, unit: 'students', trend: 'up', changePercent: 15, period: 'quarterly' },
      { id: 'm2', label: 'Workshops Delivered', value: 18, target: 24, unit: 'workshops', trend: 'up', changePercent: 20, period: 'quarterly' },
      { id: 'm3', label: 'Completion Rate', value: 88, target: 90, unit: '%', trend: 'stable', changePercent: 2, period: 'quarterly' },
    ],
  },
  {
    id: 'IMP-002',
    name: 'Community Health Clinics',
    category: 'healthcare',
    status: 'active',
    startDate: '2026-01-15',
    budget: 50000,
    budgetSpent: 48000,
    metrics: [
      { id: 'm4', label: 'Patients Served', value: 1500, target: 1500, unit: 'patients', trend: 'up', changePercent: 25, period: 'quarterly' },
      { id: 'm5', label: 'Health Services', value: 12, target: 10, unit: 'services', trend: 'up', changePercent: 8, period: 'quarterly' },
      { id: 'm6', label: 'Patient Satisfaction', value: 94, target: 90, unit: '%', trend: 'up', changePercent: 3, period: 'quarterly' },
    ],
  },
  {
    id: 'IMP-003',
    name: 'Clean Water Initiative',
    category: 'community_development',
    status: 'active',
    startDate: '2026-02-01',
    budget: 35000,
    budgetSpent: 10500,
    metrics: [
      { id: 'm7', label: 'Villages Reached', value: 8, target: 20, unit: 'villages', trend: 'up', changePercent: 100, period: 'monthly' },
      { id: 'm8', label: 'Water Systems Installed', value: 12, target: 30, unit: 'systems', trend: 'up', changePercent: 50, period: 'monthly' },
    ],
  },
  {
    id: 'IMP-004',
    name: 'Emergency Flood Relief',
    category: 'emergency_relief',
    status: 'active',
    startDate: '2026-03-01',
    budget: 75000,
    budgetSpent: 67500,
    metrics: [
      { id: 'm9', label: 'Families Assisted', value: 450, target: 500, unit: 'families', trend: 'up', changePercent: 80, period: 'monthly' },
      { id: 'm10', label: 'Relief Kits Distributed', value: 430, target: 500, unit: 'kits', trend: 'up', changePercent: 75, period: 'monthly' },
    ],
  },
];

export function getAggregateMetrics() {
  let totalBeneficiaries = 0;
  let totalBudget = 0;
  let totalSpent = 0;

  for (const p of impactPrograms) {
    totalBudget += p.budget;
    totalSpent += p.budgetSpent;
    for (const m of p.metrics) {
      if (m.unit === 'patients' || m.unit === 'students' || m.unit === 'families') {
        totalBeneficiaries += m.value;
      }
    }
  }

  return {
    totalPrograms: impactPrograms.length,
    totalBeneficiaries,
    totalBudget,
    totalSpent,
    budgetUtilization: Math.round((totalSpent / totalBudget) * 100),
    activePrograms: impactPrograms.filter(p => p.status === 'active').length,
  };
}

export function getMonthlySnapshots(): MonthlySnapshot[] {
  return [
    { month: 'Jan 2026', beneficiaries: 450, programs: 2, volunteers: 25, fundsDisbursed: 12000 },
    { month: 'Feb 2026', beneficiaries: 820, programs: 3, volunteers: 38, fundsDisbursed: 25000 },
    { month: 'Mar 2026', beneficiaries: 1100, programs: 4, volunteers: 52, fundsDisbursed: 42000 },
    { month: 'Apr 2026', beneficiaries: 1580, programs: 4, volunteers: 65, fundsDisbursed: 31000 },
    { month: 'May 2026', beneficiaries: 2010, programs: 4, volunteers: 70, fundsDisbursed: 38000 },
  ];
}

export function getCategoryBreakdown() {
  const cats: Record<string, { programs: number; budget: number; beneficiaries: number }> = {};
  for (const p of impactPrograms) {
    if (!cats[p.category]) cats[p.category] = { programs: 0, budget: 0, beneficiaries: 0 };
    cats[p.category].programs++;
    cats[p.category].budget += p.budget;
    for (const m of p.metrics) {
      if (['patients', 'students', 'families'].includes(m.unit)) {
        cats[p.category].beneficiaries += m.value;
      }
    }
  }
  return cats;
}
