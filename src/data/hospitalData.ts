export type NavTab =
  | 'command'
  | 'bed-board'
  | 'ed-flow'
  | 'discharges'
  | 'transfers'
  | 'staffing'
  | 'agents'
  | 'reports'

export type BedStatus = 'occupied' | 'clean' | 'held' | 'cleaning' | 'blocked'

export interface Bed {
  id: string
  code: string
  unitId: string
  unitName: string
  status: BedStatus
  patientName?: string
  diagnosis?: string
  acuity?: 'High' | 'Moderate' | 'Low'
  losHours?: number
  heldFor?: string
  cleaningEtaMin?: number
  blockedReason?: string
  nurseAssigned?: string
}

export interface HospitalUnit {
  id: string
  name: string
  shortName: string
  floor: string
  beds: Bed[]
  nursesOnDuty: number
  targetRatio: string
  chargeNurse: string
}

export interface AgentProposal {
  id: string
  title: string
  agentName: 'Bed Placement Agent' | 'Discharge Agent' | 'Transfer Agent' | 'Staffing Agent' | 'Turnover Agent'
  agentType: 'placement' | 'discharge' | 'transfer' | 'staffing' | 'turnover'
  timestamp: string
  badgeText: string
  badgeTone: 'blue' | 'mint' | 'red' | 'lavender' | 'yellow'
  priority: 'high' | 'urgent' | 'normal'
  summary: string
  rationale: string[]
  affectedUnitIds: string[]
  impact: {
    boardersDelta?: number
    dischargedDelta?: number
    bedsReadyDelta?: number
    bedsHeldReleased?: number
    boarderHoursSaved?: number
  }
  status: 'pending' | 'approved' | 'dismissed'
  approvedAt?: string
}

export interface LiveAgent {
  id: string
  name: string
  role: string
  status: 'active' | 'paused'
  detail: string
  actionsToday: number
  autonomy: 'Auto-hold, nurse approves' | 'Autonomous tracking' | 'Auto-dispatch EVS' | 'Sign-off required'
  avgConfidence: number
}

export interface EdBoarder {
  id: string
  patientName: string
  age: number
  chiefComplaint: string
  esi: 1 | 2 | 3 | 4
  waitMinutes: number
  targetUnitId: string
  targetUnitName: string
  status: 'waiting' | 'bed-held' | 'placed'
  assignedBedCode?: string
  isolation?: string
}

export interface DischargeCase {
  id: string
  patientName: string
  bedCode: string
  unitId: string
  unitName: string
  targetTime: string
  status: 'ready' | 'pending-transport' | 'pending-orders' | 'discharged'
  blocker?: string
  disposition: 'Home' | 'SNF' | 'Rehab' | 'Home Health'
}

export interface TransferRequest {
  id: string
  patientName: string
  age: number
  fromFacility: string
  targetUnitId: string
  targetUnitName: string
  diagnosis: string
  urgency: 'Urgent' | 'Priority' | 'Routine'
  requestedAgo: string
  transportMode: 'Air' | 'ALS Ground' | 'BLS Ground'
  status: 'pending' | 'accepted' | 'deferred'
  notes: string
}

export interface StaffingShift {
  unitId: string
  unitName: string
  floor: string
  scheduledRNs: number
  activeRNs: number
  neededRNs: number
  ratioCurrent: string
  ratioTarget: string
  floatAssigned: number
  alert?: string
}

export interface NotificationItem {
  id: string
  title: string
  detail: string
  time: string
  read: boolean
  tab: NavTab
  tone: 'blue' | 'red' | 'yellow' | 'mint'
}

export interface Facility {
  id: string
  name: string
  location: string
  totalBeds: number
  ehrSource: string
}

export const FACILITIES: Facility[] = [
  { id: 'ashford', name: 'Ashford Regional', location: 'Main Campus · 412 beds', totalBeds: 412, ehrSource: 'Epic ADT' },
  { id: 'mercy', name: 'Mercy North Medical', location: 'North Pavilion · 280 beds', totalBeds: 280, ehrSource: 'Epic ADT' },
  { id: 'stjude', name: 'St. Jude Surgical', location: 'East Tower · 196 beds', totalBeds: 196, ehrSource: 'Epic ADT' },
]

export const STAFF_USERS = [
  {
    id: 'maya',
    name: 'Maya Torres',
    role: 'Charge nurse · Med-Surg 5W',
    initials: 'MT',
    badgeId: 'RN-4821',
    shift: 'Day Shift · 07:00 – 19:00',
  },
  {
    id: 'devon',
    name: 'Devon Brooks',
    role: 'House Supervisor · Nursing Ops',
    initials: 'DB',
    badgeId: 'RN-3109',
    shift: 'Day Shift · 07:00 – 19:00',
  },
  {
    id: 'priya',
    name: 'Priya Nair',
    role: 'ED Flow Coordinator',
    initials: 'PN',
    badgeId: 'RN-5542',
    shift: 'Mid Shift · 11:00 – 23:00',
  },
]

const SAMPLE_PATIENTS = [
  { name: 'E. Vance', dx: 'CHF Exacerbation', acuity: 'High' as const },
  { name: 'R. Kowalski', dx: 'Post-op Hip Arthroplasty', acuity: 'Moderate' as const },
  { name: 'M. Delgado', dx: 'CAP / Sepsis Watch', acuity: 'High' as const },
  { name: 'S. Takahashi', dx: 'NSTEMI Telemetry', acuity: 'High' as const },
  { name: 'J. Okafor', dx: 'COPD Exacerbation', acuity: 'Moderate' as const },
  { name: 'L. Lindqvist', dx: 'Acute Cholecystitis', acuity: 'Moderate' as const },
  { name: 'A. Patel', dx: 'Diabetic Ketoacidosis', acuity: 'High' as const },
  { name: 'C. Henderson', dx: 'Cellulitis IV Abx', acuity: 'Low' as const },
  { name: 'T. Nguyen', dx: 'Syncope Workup', acuity: 'Moderate' as const },
  { name: 'H. Al-Mansoor', dx: 'GI Bleed Observation', acuity: 'Moderate' as const },
  { name: 'D. Kowalczyk', dx: 'Atrial Fibrillation RVR', acuity: 'High' as const },
  { name: 'K. Robinson', dx: 'Post-op Colectomy', acuity: 'Moderate' as const },
]

function buildUnitBeds(
  unitId: string,
  unitName: string,
  prefix: string,
  counts: { occupied: number; clean: number; held: number; cleaning: number; blocked: number }
): Bed[] {
  const beds: Bed[] = []
  let idx = 1
  const pushBeds = (status: BedStatus, count: number) => {
    for (let i = 0; i < count; i++) {
      const code = `${prefix}-${String(idx).padStart(2, '0')}`
      const sample = SAMPLE_PATIENTS[(idx + unitId.length) % SAMPLE_PATIENTS.length]
      beds.push({
        id: `${unitId}-${code}`,
        code,
        unitId,
        unitName,
        status,
        patientName: status === 'occupied' ? sample.name : undefined,
        diagnosis: status === 'occupied' ? sample.dx : undefined,
        acuity: status === 'occupied' ? sample.acuity : undefined,
        losHours: status === 'occupied' ? 14 + ((idx * 7) % 86) : undefined,
        heldFor: status === 'held' ? `ED Boarder #${10 + idx} (Agent hold)` : undefined,
        cleaningEtaMin: status === 'cleaning' ? 12 + ((idx * 9) % 35) : undefined,
        blockedReason: status === 'blocked' ? 'Isolation deep clean / maintenance' : undefined,
        nurseAssigned: status === 'occupied' ? ['R. Chen, RN', 'S. Morales, RN', 'T. Kim, RN', 'A. Osei, RN'][idx % 4] : undefined,
      })
      idx++
    }
  }
  pushBeds('occupied', counts.occupied)
  pushBeds('held', counts.held)
  pushBeds('clean', counts.clean)
  pushBeds('cleaning', counts.cleaning)
  pushBeds('blocked', counts.blocked)
  return beds
}

// Total beds = 412: Occupied 371, Clean 12, Held 6, Cleaning 14, Blocked 9
export function createInitialUnits(): HospitalUnit[] {
  return [
    {
      id: 'icu',
      name: 'ICU',
      shortName: 'ICU',
      floor: '2nd Floor West',
      nursesOnDuty: 16,
      targetRatio: '1:2',
      chargeNurse: 'L. Park, RN',
      beds: buildUnitBeds('icu', 'ICU', 'ICU', { occupied: 32, clean: 1, held: 0, cleaning: 1, blocked: 0 }),
    },
    {
      id: 'stepdown',
      name: 'Step-down',
      shortName: 'Step-down',
      floor: '3rd Floor West',
      nursesOnDuty: 11,
      targetRatio: '1:3',
      chargeNurse: 'N. Alvarez, RN',
      beds: buildUnitBeds('stepdown', 'Step-down', 'SDU', { occupied: 32, clean: 1, held: 0, cleaning: 1, blocked: 0 }),
    },
    {
      id: 'telemetry-4e',
      name: 'Telemetry 4E',
      shortName: 'Telemetry 4E',
      floor: '4th Floor East',
      nursesOnDuty: 12,
      targetRatio: '1:4',
      chargeNurse: 'M. Okafor, RN',
      beds: buildUnitBeds('telemetry-4e', 'Telemetry 4E', '4E', { occupied: 46, clean: 0, held: 0, cleaning: 1, blocked: 1 }),
    },
    {
      id: 'medsurg-5w',
      name: 'Med-Surg 5W',
      shortName: 'Med-Surg 5W',
      floor: '5th Floor West',
      nursesOnDuty: 11,
      targetRatio: '1:5',
      chargeNurse: 'Maya Torres, RN',
      beds: buildUnitBeds('medsurg-5w', 'Med-Surg 5W', '5W', { occupied: 47, clean: 1, held: 3, cleaning: 1, blocked: 0 }),
    },
    {
      id: 'medsurg-6w',
      name: 'Med-Surg 6W',
      shortName: 'Med-Surg 6W',
      floor: '6th Floor West',
      nursesOnDuty: 10,
      targetRatio: '1:5',
      chargeNurse: 'K. Bennett, RN',
      beds: buildUnitBeds('medsurg-6w', 'Med-Surg 6W', '6W', { occupied: 46, clean: 1, held: 3, cleaning: 2, blocked: 0 }),
    },
    {
      id: 'ortho',
      name: 'Orthopedics',
      shortName: 'Orthopedics',
      floor: '4th Floor North',
      nursesOnDuty: 9,
      targetRatio: '1:5',
      chargeNurse: 'J. Silva, RN',
      beds: buildUnitBeds('ortho', 'Orthopedics', 'ORT', { occupied: 36, clean: 1, held: 0, cleaning: 2, blocked: 1 }),
    },
    {
      id: 'oncology',
      name: 'Oncology',
      shortName: 'Oncology',
      floor: '7th Floor East',
      nursesOnDuty: 10,
      targetRatio: '1:4',
      chargeNurse: 'H. Sato, RN',
      beds: buildUnitBeds('oncology', 'Oncology', 'ONC', { occupied: 36, clean: 1, held: 0, cleaning: 1, blocked: 1 }),
    },
    {
      id: 'pediatrics',
      name: 'Pediatrics',
      shortName: 'Pediatrics',
      floor: '3rd Floor South',
      nursesOnDuty: 8,
      targetRatio: '1:4',
      chargeNurse: 'E. Lind, RN',
      beds: buildUnitBeds('pediatrics', 'Pediatrics', 'PED', { occupied: 27, clean: 3, held: 0, cleaning: 2, blocked: 4 }),
    },
    {
      id: 'womens',
      name: "Women's",
      shortName: "Women's",
      floor: '2nd Floor South',
      nursesOnDuty: 9,
      targetRatio: '1:4',
      chargeNurse: 'C. Baptiste, RN',
      beds: buildUnitBeds('womens', "Women's", 'WMN', { occupied: 30, clean: 2, held: 0, cleaning: 2, blocked: 2 }),
    },
    {
      id: 'behavioral',
      name: 'Behavioral',
      shortName: 'Behavioral',
      floor: '1st Floor Pavilion',
      nursesOnDuty: 8,
      targetRatio: '1:5',
      chargeNurse: 'D. Mercer, RN',
      beds: buildUnitBeds('behavioral', 'Behavioral', 'BEH', { occupied: 39, clean: 1, held: 0, cleaning: 1, blocked: 0 }),
    },
  ]
}

export const INITIAL_PROPOSALS: AgentProposal[] = [
  {
    id: 'prop-1',
    title: 'Place 6 boarders on 5W and 6W',
    agentName: 'Bed Placement Agent',
    agentType: 'placement',
    timestamp: '9 min ago',
    badgeText: '94% fit',
    badgeTone: 'lavender',
    priority: 'high',
    summary: 'Assigns 6 waiting ED Med-Surg boarders to 6 agent-held beds across Med-Surg 5W (3) and 6W (3).',
    rationale: [
      'Matches isolation, telemetry, and gender cohorting rules with zero conflicts.',
      'Cuts current ED boarder queue from 23 to 17 immediately upon transport dispatch.',
      'Balances RN workload across 5W (4.8 ratio) and 6W (4.9 ratio).',
    ],
    affectedUnitIds: ['medsurg-5w', 'medsurg-6w'],
    impact: { boardersDelta: -6, bedsHeldReleased: 6, boarderHoursSaved: 48 },
    status: 'pending',
  },
  {
    id: 'prop-2',
    title: 'Fast-track 5 discharges on 6W',
    agentName: 'Discharge Agent',
    agentType: 'discharge',
    timestamp: '14 min ago',
    badgeText: '+5 beds',
    badgeTone: 'mint',
    priority: 'high',
    summary: 'Coordinates pharmacy med-to-bed and wheelchair transport for 5 patients with signed discharge orders on 6W.',
    rationale: [
      'All 5 patients have finalized attending sign-off and cleared labs.',
      'EVS turnover team pre-staged on 6th floor; estimated 34 min bed-to-clean.',
      'Opens 5 Med-Surg beds ahead of the 6:00 PM ED admit surge.',
    ],
    affectedUnitIds: ['medsurg-6w'],
    impact: { dischargedDelta: 5, bedsReadyDelta: 5, boarderHoursSaved: 42 },
    status: 'pending',
  },
  {
    id: 'prop-3',
    title: 'Accept ICU transfer from Valley',
    agentName: 'Transfer Agent',
    agentType: 'transfer',
    timestamp: 'needs sign-off',
    badgeText: 'Urgent',
    badgeTone: 'yellow',
    priority: 'urgent',
    summary: '64M post-PCI cardiogenic shock stabilization requesting ALS transfer from Valley Community.',
    rationale: [
      'ICU bed ICU-33 is clean and ventilator-ready.',
      'Receiving intensivist Dr. H. Vance approved clinical acceptance.',
      'ETA 28 minutes via ALS ground once charge nurse signs off.',
    ],
    affectedUnitIds: ['icu'],
    impact: { boarderHoursSaved: 12 },
    status: 'pending',
  },
  {
    id: 'prop-4',
    title: 'Float 2 nurses to 5E',
    agentName: 'Staffing Agent',
    agentType: 'staffing',
    timestamp: '3 min ago',
    badgeText: '2 RNs',
    badgeTone: 'blue',
    priority: 'normal',
    summary: 'Reassigns 2 Med-Surg certified float RNs from Pedi/Float pool to cover incoming 5W/5E admissions.',
    rationale: [
      'Prevents Telemetry 4E & 5W ratio breach during 15:00–19:00 admit wave.',
      'Both RNs hold active ACLS/telemetry credentials and completed unit orientation.',
    ],
    affectedUnitIds: ['medsurg-5w', 'telemetry-4e'],
    impact: { boarderHoursSaved: 18 },
    status: 'pending',
  },
  {
    id: 'prop-5',
    title: 'Prioritize EVS turnover on 4E-47',
    agentName: 'Turnover Agent',
    agentType: 'turnover',
    timestamp: '11 min ago',
    badgeText: '-22 min',
    badgeTone: 'mint',
    priority: 'normal',
    summary: 'Elevates Telemetry 4E bed 4E-47 to STAT clean to relieve 96% unit saturation.',
    rationale: [
      '2 ESI-2 cardiac boarders currently waiting > 5h in ED.',
      'EVS Zone 4 lead has an open 20-minute window right now.',
    ],
    affectedUnitIds: ['telemetry-4e'],
    impact: { bedsReadyDelta: 1, boarderHoursSaved: 14 },
    status: 'pending',
  },
  {
    id: 'prop-6',
    title: 'Step-down downgrade for ICU-19',
    agentName: 'Bed Placement Agent',
    agentType: 'placement',
    timestamp: '19 min ago',
    badgeText: '91% fit',
    badgeTone: 'lavender',
    priority: 'normal',
    summary: 'Moves stable post-DKA patient from ICU-19 to clean Step-down bed SDU-33.',
    rationale: [
      'Anion gap closed for 14 hours; off insulin drip.',
      'Restores ICU buffer to 2 open beds before night shift.',
    ],
    affectedUnitIds: ['icu', 'stepdown'],
    impact: { bedsReadyDelta: 1, boarderHoursSaved: 11 },
    status: 'pending',
  },
  {
    id: 'prop-7',
    title: 'Pre-stage Orthopedics discharge lounge',
    agentName: 'Discharge Agent',
    agentType: 'discharge',
    timestamp: '26 min ago',
    badgeText: '+3 beds',
    badgeTone: 'blue',
    priority: 'normal',
    summary: 'Moves 3 ambulatory post-op ortho patients awaiting family pickup to Hospitality Lounge.',
    rationale: [
      'PT clearance and discharge teaching already signed in Epic.',
      'Frees 3 Ortho beds 95 minutes earlier than baseline.',
    ],
    affectedUnitIds: ['ortho'],
    impact: { dischargedDelta: 3, bedsReadyDelta: 2, boarderHoursSaved: 8 },
    status: 'pending',
  },
]

export const INITIAL_LIVE_AGENTS: LiveAgent[] = [
  {
    id: 'agent-placement',
    name: 'Bed Placement',
    role: 'Matches ED boarders & downgrades to staffed beds',
    status: 'active',
    detail: '11 matches, 6 need you',
    actionsToday: 38,
    autonomy: 'Auto-hold, nurse approves',
    avgConfidence: 95,
  },
  {
    id: 'agent-discharge',
    name: 'Discharge',
    role: 'Tracks orders, pharmacy, PT & transport blockers',
    status: 'active',
    detail: 'Tracking 64 discharges',
    actionsToday: 52,
    autonomy: 'Autonomous tracking',
    avgConfidence: 93,
  },
  {
    id: 'agent-turnover',
    name: 'Turnover',
    role: 'Dispatches EVS & monitors clean-to-ready SLAs',
    status: 'active',
    detail: '14 beds cleaning, 41 min avg',
    actionsToday: 31,
    autonomy: 'Auto-dispatch EVS',
    avgConfidence: 97,
  },
  {
    id: 'agent-transfer',
    name: 'Transfer',
    role: 'Triages regional inbound & outbound requests',
    status: 'active',
    detail: '6 inbound requests',
    actionsToday: 12,
    autonomy: 'Sign-off required',
    avgConfidence: 91,
  },
  {
    id: 'agent-staffing',
    name: 'Staffing',
    role: 'Balances RN ratios & float pool allocations',
    status: 'active',
    detail: 'Float pool on 5E surge',
    actionsToday: 13,
    autonomy: 'Sign-off required',
    avgConfidence: 94,
  },
]

export const INITIAL_ED_BOARDERS: EdBoarder[] = [
  { id: 'ed-1', patientName: 'Marcus Holloway', age: 68, chiefComplaint: 'Community-acquired pneumonia', esi: 2, waitMinutes: 318, targetUnitId: 'medsurg-5w', targetUnitName: 'Med-Surg 5W', status: 'bed-held', assignedBedCode: '5W-48' },
  { id: 'ed-2', patientName: 'Evelyn Cho', age: 74, chiefComplaint: 'Acute decompensated CHF', esi: 2, waitMinutes: 294, targetUnitId: 'telemetry-4e', targetUnitName: 'Telemetry 4E', status: 'waiting' },
  { id: 'ed-3', patientName: 'Carlos Mendez', age: 59, chiefComplaint: 'Pyelonephritis / IV antibiotics', esi: 3, waitMinutes: 276, targetUnitId: 'medsurg-5w', targetUnitName: 'Med-Surg 5W', status: 'bed-held', assignedBedCode: '5W-49' },
  { id: 'ed-4', patientName: 'Hannah Brooks', age: 62, chiefComplaint: 'Small bowel obstruction', esi: 2, waitMinutes: 261, targetUnitId: 'medsurg-5w', targetUnitName: 'Med-Surg 5W', status: 'bed-held', assignedBedCode: '5W-50' },
  { id: 'ed-5', patientName: 'Arthur Pendelton', age: 81, chiefComplaint: 'COPD exacerbation', esi: 2, waitMinutes: 245, targetUnitId: 'medsurg-6w', targetUnitName: 'Med-Surg 6W', status: 'bed-held', assignedBedCode: '6W-47' },
  { id: 'ed-6', patientName: 'Nadia Benali', age: 52, chiefComplaint: 'Cellulitis right lower extremity', esi: 3, waitMinutes: 230, targetUnitId: 'medsurg-6w', targetUnitName: 'Med-Surg 6W', status: 'bed-held', assignedBedCode: '6W-48' },
  { id: 'ed-7', patientName: 'Gregory Walsh', age: 66, chiefComplaint: 'Atrial fibrillation w/ RVR', esi: 2, waitMinutes: 215, targetUnitId: 'telemetry-4e', targetUnitName: 'Telemetry 4E', status: 'waiting' },
  { id: 'ed-8', patientName: 'Denise Washington', age: 70, chiefComplaint: 'Acute kidney injury', esi: 3, waitMinutes: 198, targetUnitId: 'medsurg-6w', targetUnitName: 'Med-Surg 6W', status: 'bed-held', assignedBedCode: '6W-49' },
  { id: 'ed-9', patientName: 'Owen Gallagher', age: 44, chiefComplaint: 'Tibial plateau fracture', esi: 3, waitMinutes: 174, targetUnitId: 'ortho', targetUnitName: 'Orthopedics', status: 'waiting' },
  { id: 'ed-10', patientName: 'Sonia Alvarez', age: 58, chiefComplaint: 'Febrile neutropenia', esi: 2, waitMinutes: 152, targetUnitId: 'oncology', targetUnitName: 'Oncology', status: 'waiting', isolation: 'Protective' },
]

export const INITIAL_DISCHARGES: DischargeCase[] = [
  { id: 'dc-1', patientName: 'Robert Miller', bedCode: '6W-12', unitId: 'medsurg-6w', unitName: 'Med-Surg 6W', targetTime: '3:00 PM', status: 'ready', disposition: 'Home' },
  { id: 'dc-2', patientName: 'Patricia Gomez', bedCode: '6W-18', unitId: 'medsurg-6w', unitName: 'Med-Surg 6W', targetTime: '3:15 PM', status: 'ready', disposition: 'Home Health' },
  { id: 'dc-3', patientName: 'Kenneth Wu', bedCode: '6W-24', unitId: 'medsurg-6w', unitName: 'Med-Surg 6W', targetTime: '3:30 PM', status: 'pending-transport', blocker: 'Wheelchair escort queued', disposition: 'Home' },
  { id: 'dc-4', patientName: 'Beatrice Mensah', bedCode: '6W-31', unitId: 'medsurg-6w', unitName: 'Med-Surg 6W', targetTime: '3:30 PM', status: 'ready', disposition: 'SNF' },
  { id: 'dc-5', patientName: 'Donald Fitzgerald', bedCode: '6W-39', unitId: 'medsurg-6w', unitName: 'Med-Surg 6W', targetTime: '3:45 PM', status: 'pending-transport', blocker: 'Med-to-bed pickup', disposition: 'Home' },
  { id: 'dc-6', patientName: 'Claire Moreau', bedCode: '4E-14', unitId: 'telemetry-4e', unitName: 'Telemetry 4E', targetTime: '4:00 PM', status: 'pending-orders', blocker: 'Final troponin review', disposition: 'Home' },
  { id: 'dc-7', patientName: 'Samuel Lindholm', bedCode: 'ORT-09', unitId: 'ortho', unitName: 'Orthopedics', targetTime: '3:15 PM', status: 'ready', disposition: 'Rehab' },
  { id: 'dc-8', patientName: 'Linda Osei', bedCode: '5W-07', unitId: 'medsurg-5w', unitName: 'Med-Surg 5W', targetTime: '2:00 PM', status: 'discharged', disposition: 'Home' },
]

export const INITIAL_TRANSFERS: TransferRequest[] = [
  {
    id: 'tr-1',
    patientName: 'Raymond Vance',
    age: 64,
    fromFacility: 'Valley Community Hospital',
    targetUnitId: 'icu',
    targetUnitName: 'ICU',
    diagnosis: 'Post-PCI cardiogenic shock stabilization',
    urgency: 'Urgent',
    requestedAgo: '12 min ago',
    transportMode: 'ALS Ground',
    status: 'pending',
    notes: 'Receiving intensivist Dr. H. Vance approved. ICU-33 clean & ventilator-ready.',
  },
  {
    id: 'tr-2',
    patientName: 'Miriam Goldstein',
    age: 77,
    fromFacility: 'St. Mary Rural Clinic',
    targetUnitId: 'telemetry-4e',
    targetUnitName: 'Telemetry 4E',
    diagnosis: 'Complete heart block — pacemaker eval',
    urgency: 'Priority',
    requestedAgo: '28 min ago',
    transportMode: 'Air',
    status: 'pending',
    notes: 'Cardiology consult accepted. Waiting on 4E-47 STAT EVS turnover.',
  },
  {
    id: 'tr-3',
    patientName: 'Jose Castellanos',
    age: 49,
    fromFacility: 'Mercy North Medical',
    targetUnitId: 'ortho',
    targetUnitName: 'Orthopedics',
    diagnosis: 'Complex acetabular fracture',
    urgency: 'Routine',
    requestedAgo: '44 min ago',
    transportMode: 'BLS Ground',
    status: 'pending',
    notes: 'Ortho trauma team scheduled OR slot for 07:30 tomorrow.',
  },
  {
    id: 'tr-4',
    patientName: 'Grace Chen',
    age: 34,
    fromFacility: 'Oakridge Birthing Center',
    targetUnitId: 'womens',
    targetUnitName: "Women's",
    diagnosis: 'Severe preeclampsia monitoring',
    urgency: 'Priority',
    requestedAgo: '1 hr ago',
    transportMode: 'ALS Ground',
    status: 'accepted',
    notes: 'En route, ETA 11 minutes. Bed WMN-31 prepped.',
  },
]

export const INITIAL_STAFFING: StaffingShift[] = [
  { unitId: 'icu', unitName: 'ICU', floor: '2W', scheduledRNs: 16, activeRNs: 16, neededRNs: 16, ratioCurrent: '1:2.0', ratioTarget: '1:2', floatAssigned: 0 },
  { unitId: 'stepdown', unitName: 'Step-down', floor: '3W', scheduledRNs: 11, activeRNs: 11, neededRNs: 11, ratioCurrent: '1:2.9', ratioTarget: '1:3', floatAssigned: 0 },
  { unitId: 'telemetry-4e', unitName: 'Telemetry 4E', floor: '4E', scheduledRNs: 12, activeRNs: 11, neededRNs: 12, ratioCurrent: '1:4.2', ratioTarget: '1:4', floatAssigned: 0, alert: '1 RN short for 6 PM admit surge' },
  { unitId: 'medsurg-5w', unitName: 'Med-Surg 5W', floor: '5W', scheduledRNs: 11, activeRNs: 10, neededRNs: 12, ratioCurrent: '1:4.7', ratioTarget: '1:5', floatAssigned: 0, alert: 'Float 2 RNs recommended' },
  { unitId: 'medsurg-6w', unitName: 'Med-Surg 6W', floor: '6W', scheduledRNs: 10, activeRNs: 10, neededRNs: 10, ratioCurrent: '1:4.6', ratioTarget: '1:5', floatAssigned: 0 },
  { unitId: 'ortho', unitName: 'Orthopedics', floor: '4N', scheduledRNs: 9, activeRNs: 9, neededRNs: 8, ratioCurrent: '1:4.0', ratioTarget: '1:5', floatAssigned: 0 },
  { unitId: 'pediatrics', unitName: 'Pediatrics', floor: '3S', scheduledRNs: 8, activeRNs: 8, neededRNs: 7, ratioCurrent: '1:3.4', ratioTarget: '1:4', floatAssigned: 0 },
]

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'Bed Placement Agent queued 6 placements',
    detail: '94% fit across Med-Surg 5W and 6W — ready for one-click approval.',
    time: '9 min ago',
    read: false,
    tab: 'command',
    tone: 'blue',
  },
  {
    id: 'notif-2',
    title: 'Telemetry 4E reached 96% occupancy',
    detail: '46 of 48 beds occupied. Turnover Agent elevated 4E-47 to STAT clean.',
    time: '12 min ago',
    read: false,
    tab: 'bed-board',
    tone: 'red',
  },
  {
    id: 'notif-3',
    title: 'Urgent ICU transfer request from Valley',
    detail: '64M post-PCI stabilization awaiting charge nurse sign-off.',
    time: '14 min ago',
    read: false,
    tab: 'transfers',
    tone: 'yellow',
  },
]

export const FORECAST_12H = [
  { time: '2p', withPlan: 23, withoutPlan: 23, note: 'Now 23' },
  { time: '3p', withPlan: 17, withoutPlan: 24, note: '6 placements land' },
  { time: '4p', withPlan: 14, withoutPlan: 25 },
  { time: '5p', withPlan: 11, withoutPlan: 26, note: '5 patients go home' },
  { time: '6p', withPlan: 9, withoutPlan: 26, note: '17 fewer waiting' },
  { time: '7p', withPlan: 9, withoutPlan: 24 },
  { time: '8p', withPlan: 8, withoutPlan: 22 },
  { time: '9p', withPlan: 8, withoutPlan: 21 },
  { time: '10p', withPlan: 8, withoutPlan: 20 },
  { time: '11p', withPlan: 7, withoutPlan: 19 },
  { time: '12a', withPlan: 7, withoutPlan: 19 },
  { time: '1a', withPlan: 7, withoutPlan: 18 },
  { time: '2a', withPlan: 7, withoutPlan: 18 },
]

export const FORECAST_24H = [
  { time: '2p', withPlan: 23, withoutPlan: 23, note: 'Now 23' },
  { time: '4p', withPlan: 14, withoutPlan: 25, note: '6 placements land' },
  { time: '6p', withPlan: 9, withoutPlan: 26, note: 'Under goal' },
  { time: '8p', withPlan: 8, withoutPlan: 22 },
  { time: '10p', withPlan: 8, withoutPlan: 20 },
  { time: '12a', withPlan: 7, withoutPlan: 19 },
  { time: '2a', withPlan: 7, withoutPlan: 18 },
  { time: '4a', withPlan: 6, withoutPlan: 16 },
  { time: '6a', withPlan: 5, withoutPlan: 15 },
  { time: '8a', withPlan: 6, withoutPlan: 17 },
  { time: '10a', withPlan: 8, withoutPlan: 21 },
  { time: '12p', withPlan: 7, withoutPlan: 22 },
  { time: '2p+', withPlan: 6, withoutPlan: 20 },
]
