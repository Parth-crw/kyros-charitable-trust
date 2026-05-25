/**
 * Volunteer Coordination System
 * Kyros Charitable Trust — managing community volunteers across all programs.
 */

export interface Volunteer {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  joinedAt: string;
  status: 'active' | 'inactive' | 'pending';
  skills: string[];
  availability: 'weekdays' | 'weekends' | 'flexible' | 'evenings';
  totalHours: number;
  programsEnrolled: string[];
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
}

export interface VolunteerRole {
  id: string;
  title: string;
  program: string;
  location: string;
  commitment: string;
  slots: number;
  slotsFilled: number;
  skillsRequired: string[];
  status: 'open' | 'filled' | 'closed';
  startDate: string;
}

export const mockVolunteers: Volunteer[] = [
  {
    id: 'VOL-001', name: 'Sarah Chen', email: 'sarah.c@email.com', phone: '+1-555-0101',
    location: 'Coastal Belt', joinedAt: '2026-01-10', status: 'active',
    skills: ['teaching', 'mentoring', 'curriculum design'],
    availability: 'weekdays', totalHours: 85,
    programsEnrolled: ['Youth Digital Literacy'],
    tier: 'platinum',
  },
  {
    id: 'VOL-002', name: 'Marcus Johnson', email: 'marcus.j@email.com', phone: '+1-555-0102',
    location: 'Northern Corridor', joinedAt: '2026-01-15', status: 'active',
    skills: ['healthcare', 'first aid', 'logistics'],
    availability: 'flexible', totalHours: 120,
    programsEnrolled: ['Community Health Clinics', 'Emergency Flood Relief'],
    tier: 'platinum',
  },
  {
    id: 'VOL-003', name: 'Amara Okafor', email: 'amara.o@email.com', phone: '+1-555-0103',
    location: 'Coastal Belt', joinedAt: '2026-02-01', status: 'active',
    skills: ['community organizing', 'translation', 'event planning'],
    availability: 'weekends', totalHours: 45,
    programsEnrolled: ['Clean Water Initiative'],
    tier: 'gold',
  },
  {
    id: 'VOL-004', name: 'David Park', email: 'david.p@email.com', phone: '+1-555-0104',
    location: 'Northern Corridor', joinedAt: '2026-02-15', status: 'active',
    skills: ['engineering', 'construction', 'water systems'],
    availability: 'weekdays', totalHours: 90,
    programsEnrolled: ['Clean Water Initiative'],
    tier: 'gold',
  },
  {
    id: 'VOL-005', name: 'Elena Rodriguez', email: 'elena.r@email.com', phone: '+1-555-0105',
    location: 'Coastal Belt', joinedAt: '2026-03-01', status: 'active',
    skills: ['counseling', 'youth work', 'arts'],
    availability: 'evenings', totalHours: 30,
    programsEnrolled: ['Youth Digital Literacy'],
    tier: 'silver',
  },
  {
    id: 'VOL-006', name: 'James Wilson', email: 'james.w@email.com', phone: '+1-555-0106',
    location: 'Northern Corridor', joinedAt: '2026-03-15', status: 'pending',
    skills: ['logistics', 'driving', 'warehouse'],
    availability: 'flexible', totalHours: 0,
    programsEnrolled: [],
    tier: 'bronze',
  },
];

export const mockRoles: VolunteerRole[] = [
  {
    id: 'ROL-001', title: 'Digital Literacy Coach', program: 'Youth Digital Literacy',
    location: 'Coastal Belt', commitment: '4 hrs/week', slots: 8, slotsFilled: 5,
    skillsRequired: ['teaching', 'basic computing'], status: 'open', startDate: '2026-06-01',
  },
  {
    id: 'ROL-002', title: 'Health Screening Assistant', program: 'Community Health Clinics',
    location: 'Northern Corridor', commitment: '6 hrs/week', slots: 4, slotsFilled: 4,
    skillsRequired: ['healthcare', 'first aid'], status: 'filled', startDate: '2026-05-15',
  },
  {
    id: 'ROL-003', title: 'Water System Installer', program: 'Clean Water Initiative',
    location: 'Rural Villages', commitment: '8 hrs/week', slots: 10, slotsFilled: 3,
    skillsRequired: ['engineering', 'construction'], status: 'open', startDate: '2026-06-15',
  },
  {
    id: 'ROL-004', title: 'Relief Distribution Volunteer', program: 'Emergency Flood Relief',
    location: 'Northern Corridor', commitment: 'Flexible', slots: 20, slotsFilled: 18,
    skillsRequired: ['logistics', 'teamwork'], status: 'open', startDate: '2026-05-20',
  },
];

export function getVolunteerStats() {
  const active = mockVolunteers.filter(v => v.status === 'active').length;
  const totalHours = mockVolunteers.reduce((sum, v) => sum + v.totalHours, 0);
  const byTier: Record<string, number> = {};
  for (const v of mockVolunteers) byTier[v.tier] = (byTier[v.tier] || 0) + 1;

  return { total: mockVolunteers.length, active, totalHours, byTier };
}

export function getRoleStats() {
  const open = mockRoles.filter(r => r.status === 'open').length;
  const totalSlots = mockRoles.reduce((sum, r) => sum + r.slots, 0);
  const totalFilled = mockRoles.reduce((sum, r) => sum + r.slotsFilled, 0);

  return { total: mockRoles.length, open, totalSlots, totalFilled, fillRate: Math.round((totalFilled / totalSlots) * 100) };
}

export const tierInfo = {
  platinum: { label: 'Platinum', minHours: 100, color: 'bg-purple-100 text-purple-800', icon: '💎' },
  gold: { label: 'Gold', minHours: 50, color: 'bg-yellow-100 text-yellow-800', icon: '🥇' },
  silver: { label: 'Silver', minHours: 25, color: 'bg-gray-100 text-gray-800', icon: '🥈' },
  bronze: { label: 'Bronze', minHours: 0, color: 'bg-orange-100 text-orange-800', icon: '🥉' },
};
