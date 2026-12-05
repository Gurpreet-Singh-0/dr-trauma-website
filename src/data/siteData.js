export const CONTACT_INFO = {
  brandName: 'Dr. Trauma Cleanup Services',
  shortName: 'Dr. Trauma',
  subtitle: 'Restoration & Specialty Cleanup',
  contactPerson: 'Dakshit Paul',
  phoneDisplay: '780-502-8174',
  phoneRaw: '+17805028174',
  whatsappNumber: '17805028174',
  phoneHref: 'tel:+17805028174',
  email: 'Dr.traumacleanup@outlook.com',
  emailHref: 'mailto:Dr.traumacleanup@outlook.com',
  city: 'Grande Prairie, Alberta',
  region: 'Peace Region',
  serviceAreaLine: 'Grande Prairie & the Peace Region, AB'
};

export const NAV_ITEMS = [
  { path: '/', label: 'Home' },
  { path: '/services', label: 'Services' },
  { path: '/partners', label: 'For Partners' },
  { path: '/about', label: 'About' },
  { path: '/contact', label: 'Contact & Book' }
];

export const SERVICES = [
  {
    id: 'water-mitigation',
    code: 'SVC-01',
    title: 'Water Mitigation',
    shortDesc:
      'Rapid extraction, affected-area control, structural drying support, and restoration coordination.',
    description:
      'When water enters a structure, fast containment limits secondary damage. We handle immediate extraction, stabilization, moisture logging, and contents protection so repairs can begin on schedule.',
    bullets: [
      'Emergency water extraction',
      'Structural drying support',
      'Moisture readings & documentation',
      'Contents protection & handling'
    ]
  },
  {
    id: 'fire-smoke',
    code: 'SVC-02',
    title: 'Fire & Smoke Cleanup',
    shortDesc:
      'Stabilizing fire- and smoke-affected interiors, residue removal, odour control, and file documentation.',
    description:
      'Smoke and soot settle quickly into structural surfaces and contents. We clean affected areas thoroughly, support odour neutralization, and document site conditions for adjusters and contractors.',
    bullets: [
      'Smoke & soot residue cleanup',
      'Odour-control support',
      'Contents cleaning & salvage prep',
      'Insurance-ready damage documentation'
    ]
  },
  {
    id: 'trauma-biohazard',
    code: 'SVC-03',
    title: 'Trauma & Biohazard Cleanup',
    shortDesc:
      'Discreet, safety-first remediation for trauma scenes, unattended deaths, and biohazard environments.',
    description:
      'Handled with respect, strict PPE protocols, and controlled containment. Our IICRC Trauma & Crime Scene credential backs safe decontamination and compliant biohazard waste handling.',
    bullets: [
      'Trauma scene remediation',
      'Biohazard cleanup & containment',
      'Thorough surface decontamination',
      'Safe, compliant waste handling'
    ]
  },
  {
    id: 'contents-specialty',
    code: 'SVC-04',
    title: 'Contents & Specialty Cleanup',
    shortDesc:
      'Careful pack-out/pack-back support, selective demolition assistance, and specialty restoration labour.',
    description:
      'Support for complex restoration jobs requiring organized contents handling, inventory logging, site prep, or extra field labour during high-volume events.',
    bullets: [
      'Careful contents handling',
      'Pack-out & pack-back support',
      'Selective demolition support',
      'Clear project & photo documentation'
    ]
  }
];

export const PROCESS_STEPS = [
  {
    step: 'Step 1',
    title: 'Receive the call or message',
    description:
      'We gather site address, scope, safety considerations, and urgency right away.'
  },
  {
    step: 'Step 2',
    title: 'Mobilize crew & gear',
    description:
      'We coordinate personnel, PPE, equipment, and site access for the job requirements.'
  },
  {
    step: 'Step 3',
    title: 'Stabilize & remediate',
    description:
      'We execute the assigned mitigation or specialty-cleanup scope cleanly and safely.'
  },
  {
    step: 'Step 4',
    title: 'Document & hand off',
    description:
      'We provide clear job records and status updates so restoration or insurance files keep moving.'
  }
];

export const PARTNER_BENEFITS = [
  {
    title: 'Overflow capacity',
    description:
      'Dependable field support during seasonal surges, storm events, and high-volume weeks.'
  },
  {
    title: 'After-hours & urgent dispatch',
    description:
      'Backup availability when your primary crews are already committed.'
  },
  {
    title: 'Specialty scopes handled right',
    description:
      'Trauma, biohazard, water mitigation, fire/smoke cleanup, and contents labour.'
  },
  {
    title: 'Clean file documentation',
    description:
      'Straightforward job notes and progress updates built for restoration files and adjusters.'
  }
];

export const CORE_PRINCIPLES = [
  {
    title: 'Discretion & Respect',
    description:
      'Sensitive scenes and property losses are handled quietly, respectfully, and professionally.'
  },
  {
    title: 'Show-Up Reliability',
    description:
      'Property owners and restoration partners count on clear communication and crews that arrive when promised.'
  },
  {
    title: 'Safety & Containment',
    description:
      'Proper PPE, controlled work zones, and safe waste handling come before anything else.'
  },
  {
    title: 'Clear Documentation',
    description:
      'Accurate records of site conditions and completed work help everyone move the claim or project forward.'
  }
];

export const SERVICE_OPTIONS = [
  'Emergency / General Dispatch',
  'Water Mitigation',
  'Fire & Smoke Cleanup',
  'Trauma & Biohazard Cleanup',
  'Contents & Specialty Cleanup',
  'Vendor / Subcontractor Partnership'
];

export const URGENCY_OPTIONS = [
  'Emergency — Need response today',
  'Urgent — Within 24–48 hours',
  'Scheduled / Quote Request',
  'Partner / Subcontractor Inquiry'
];
