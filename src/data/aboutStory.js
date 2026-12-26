// Update verified Intellixsoft story photos, CEO profile, certificate, and office images here.
// Place local image files under /public/images/ and reference them as '/images/filename.jpg'.
// Leave fields empty ('') to show clean, honest editorial placeholders until verified assets are ready.

export const STORY_TIMELINE = [
  {
    id: 'year-1',
    num: '01',
    label: 'Year One',
    title: 'The Foundation',
    subtitle: 'Beginning, vision, learning & discipline.',
    description:
      'Every meaningful company starts with curiosity and the decision to build. Year One laid Intellixsoft’s foundation in Bahawalpur—defining our standards around clear scope, practical engineering, honest communication, and genuine care for every deliverable.',
    pillars: ['Initial vision & brand identity', 'Core development & design foundations', 'Commitment to transparent client work'],
    photo: '/images/year-1.jpg',
    photoCaption: 'Placeholder studio visual — replace with real Year One photo (/images/year-1.jpg)',
  },
  {
    id: 'year-2',
    num: '02',
    label: 'Year Two',
    title: 'The Evolution',
    subtitle: 'Sharper craft, broader skills & collaboration.',
    description:
      'As our experience deepened, our team strengthened how engineering, visual design, marketing, and automation work together—moving beyond isolated tasks toward cohesive, end-to-end digital solutions built for modern businesses.',
    pillars: ['Integrated build, design & growth workflow', 'Deeper React, Python & ML capabilities', 'Stronger creative direction & QA culture'],
    photo: '/images/year-2.jpg',
    photoCaption: 'Placeholder studio visual — replace with real Year Two photo (/images/year-2.jpg)',
  },
  {
    id: 'year-3',
    num: '03',
    label: 'Year Three',
    title: 'The Expansion',
    subtitle: 'Connected capabilities & global ambition.',
    description:
      'Today, from Ruhul Plaza in Bahawalpur, Intellixsoft combines six coordinated digital disciplines—supporting local Pakistani businesses and international clients looking for modern websites, practical machine learning, design, marketing, and automation.',
    pillars: ['Six coordinated service divisions', 'Local & international collaboration', 'Long-term focus on scalable craft'],
    photo: '/images/year-3.jpg',
    photoCaption: 'Placeholder studio visual — replace with real Year Three photo (/images/year-3.jpg)',
  },
];

export const CEO_PROFILE = {
  // Replace with verified CEO details when ready.
  name: '[CEO NAME]',
  title: 'Chief Executive Officer',
  photo: '/images/ceo.jpg',
  linkedin: '',
  signature: '',
  biography:
    'Add the verified CEO biography in src/data/aboutStory.js—highlighting background, leadership journey at Intellixsoft, and areas of focus.',
  philosophy:
    'Good technology should feel clear, dependable, and built for the people who use it every day—never hidden behind jargon or empty promises.',
  expertise: ['Product Vision', 'Software Strategy', 'Client Partnerships', 'Team Culture'],
  leadershipNote:
    'We built Intellixsoft to make reliable technology and thoughtful design accessible to ambitious businesses. Our promise has stayed simple since day one: listen carefully, communicate honestly, and deliver work we are proud to put our name on.',
};

export const CULTURE_ITEMS = [
  { id: 'collab', label: 'Team Collaboration', slot: '/images/culture-collab.jpg', photo: '/images/culture-collab.jpg', span: 'md:col-span-2 md:row-span-2', height: 'min-h-[260px] md:min-h-[380px]' },
  { id: 'desk', label: 'Development Workstations', slot: '/images/office-workspace.jpg', photo: '/images/office-workspace.jpg', span: 'md:col-span-1', height: 'min-h-[210px]' },
  { id: 'brainstorm', label: 'Creative Brainstorming', slot: '/images/year-2.jpg', photo: '/images/year-2.jpg', span: 'md:col-span-1', height: 'min-h-[210px]' },
  { id: 'learning', label: 'Studio Environment', slot: '/images/year-3.jpg', photo: '/images/year-3.jpg', span: 'md:col-span-2', height: 'min-h-[220px]' },
];

export const CULTURE_VALUES = [
  { word: 'CREATIVITY', desc: 'Think beyond conventional solutions.' },
  { word: 'COLLABORATION', desc: 'Build better things together.' },
  { word: 'LEARNING', desc: 'Grow through continuous exploration.' },
  { word: 'INNOVATION', desc: 'Embrace new technologies and ideas.' },
  { word: 'EXCELLENCE', desc: 'Care about quality and details.' },
];

export const BELIEFS = [
  {
    num: '01',
    title: 'Think Differently',
    desc: 'We approach challenges with curiosity and creative thinking.',
  },
  {
    num: '02',
    title: 'Build Intelligently',
    desc: 'We combine technology, engineering, and practical business understanding.',
  },
  {
    num: '03',
    title: 'Grow Together',
    desc: 'We believe that meaningful progress comes from teamwork, learning, and long-term relationships.',
  },
];

export const CERTIFICATE = {
  // Replace with your original scanned certificate file placed in /public/images/certificate.png
  // Only populate issuingAuthority, issueDate, and verificationInfo once verified on the certificate.
  title: 'Intellixsoft Official Certificate',
  image: '',
  downloadUrl: '',
  issuingAuthority: '',
  issueDate: '',
  verificationInfo: '',
};

export const OFFICE = {
  plaza: 'Ruhul Plaza',
  city: 'Bahawalpur, Punjab, Pakistan',
  fullAddress: 'Ruhul Plaza, Bahawalpur, Punjab, Pakistan',
  statement:
    'From Bahawalpur, we are building digital solutions for businesses with ambitions beyond boundaries.',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Ruhul+Plaza+Bahawalpur+Pakistan',
  photos: [
    { id: 'exterior', label: 'Office Exterior — Ruhul Plaza', slot: '/images/office-exterior.jpg', photo: '/images/office-exterior.jpg' },
    { id: 'interior', label: 'Studio Interior', slot: '/images/office-interior.jpg', photo: '/images/office-interior.jpg' },
    { id: 'workspace', label: 'Team Workspace', slot: '/images/office-workspace.jpg', photo: '/images/office-workspace.jpg' },
  ],
};
