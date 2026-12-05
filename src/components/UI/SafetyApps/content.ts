export const partnership = 'In partnership with SAFVR';

export const safetyApps = [
  {
    slug: 'aura',
    name: 'AURA',
    description: 'AI detects unsafe acts, unsafe conditions, and near misses live from CCTV.',
    usefulFor: [
      'Factories & warehouses with CCTV',
      'Loading bays with forklift traffic',
      'Sites with many contract workers',
      'Safety teams that need photo evidence for audits',
    ],
    problems: [
      'Unsafe acts and conditions can go unnoticed on live camera feeds.',
      'A near miss can be hard to follow up without evidence.',
      'Incident reports and corrective actions can become disconnected.',
    ],
    steps: [
      'Connect CCTV and IoT. AI monitors live CCTV for unsafe acts, unsafe conditions, and near misses.',
      'Review real-time alerts and evidence. AURA automates the workflow from incident to corrective action to approval.',
      'Turn incidents into micro-training.',
    ],
    screenshots: ['Live alerts and evidence', 'Corrective action and approval'],
  },
  {
    slug: 'nita',
    name: 'NITA',
    description: 'Keep training and certificate records in one place.',
    usefulFor: [
      'Induction of new contract workers at the gate',
      'Tracking certificate expiry & refresher due dates',
      'Showing training records during client audits',
      'Training across many sites in one place',
    ],
    problems: [
      'Training records are spread across files.',
      'It takes time to check what someone has completed.',
      'Certificates are difficult to find when needed.',
    ],
    steps: ['Record training.', 'Keep the related certificate records together.', 'Look up training and certificates when needed.'],
    screenshots: ['Worker training records', 'Certificate details', 'Compliance overview'],
  },
  {
    slug: 'mynifs',
    name: 'MyNIFS',
    description: 'Manage HR, attendance, and payroll.',
    usefulFor: [
      'Monthly attendance to payroll for site staff',
      'HR check before payroll is released',
      'Managing employees across many sites',
      'PF & ESI-ready payroll reports',
    ],
    problems: [
      'Employee information is scattered across HR files.',
      'Attendance takes time to reconcile.',
      'Preparing payroll means checking records from several places.',
    ],
    steps: ['Maintain HR records.', 'Record and review attendance.', 'Manage payroll.'],
    screenshots: ['Attendance summary', 'Payroll review', 'Employee list'],
  },
  {
    slug: 'vachas',
    name: 'Vachas',
    description: 'An AI WhatsApp assistant that replies to every enquiry 24/7.',
    usefulFor: [
      'Institutes answering course enquiries on WhatsApp',
      'Replying to enquiries after office hours',
      'Turning WhatsApp chats into leads',
      'Staff taking over chats when needed',
    ],
    problems: [
      'WhatsApp enquiries arrive outside office hours.',
      'Busy staff can miss an incoming message.',
      'Waiting for a reply delays the conversation.',
    ],
    steps: ['An enquiry arrives on WhatsApp.', 'Vachas handles the incoming message.', 'The AI assistant sends a reply, any time of day.'],
    screenshots: ['WhatsApp inbox', 'Admissions pipeline', 'Enquiry dashboard'],
  },
] as const;
