// Everything shown on the homepage comes from this file.
// Edit the text here; the page layout lives in src/pages/index.astro.

export const profile = {
  name: 'George Thomas',
  headline: 'IT infrastructure and ERP service management',
  location: 'Sharjah, UAE',
  intro: 'This is my website, and it runs entirely on AWS.',
  about: [
    'I have spent 13 years keeping business systems running: first in enterprise support at Hewlett-Packard, then for more than ten years with an ERP partner in Dubai, where I moved from customer service to IT and ERP service management consultant.',
    'My work sits where infrastructure meets the business. I build Windows servers, set up SQL Server on-premises and on AWS, connect point-of-sale systems to the ERP, and trace a problem to its root cause rather than patching the symptom. I also train the people who use these systems and write the procedures they follow.',
    "I'm now building on that with cloud: a postgraduate certificate in cloud computing, an M.Sc. in Data Science, AWS certification study, and this website, which I run on AWS infrastructure defined in code.",
  ],
  languages: ['English', 'Hindi', 'Malayalam', 'Tamil'],
};

export const contact = {
  // Fill these in to show them on the site; leave as null to hide.
  email: 'georgethomas985@gmail.com' as string | null,
  phone: '+971 50 596 8054' as string | null,
  linkedin: 'https://www.linkedin.com/in/georgethomas985' as string | null,
  github: 'https://github.com/byteatebitsdev',
};

export const experience = [
  {
    org: 'Sequential Soft FZ LLC, Dubai',
    note: 'Partner for ICG Software (ERP)',
    dates: '2015 to 2026',
    roles: ['IT & ERP Service Management Consultant', 'Customer Services Officer (first role)'],
    points: [
      'Built Windows servers from scratch, including Active Directory, backups and VPN access.',
      'Installed SQL Server databases on-premises and on AWS, and connected them to the ERP.',
      'Connected point-of-sale front ends to SQL Server and the ERP over remote links, tracing each sale through stock and costing.',
      'Troubleshot network communication across on-premises and cloud setups; supported DNS, DHCP, VPN and Wi-Fi.',
      'Implemented and supported ERP modules for finance and accounting, purchasing, sales and materials.',
      'Trained users, mentored junior analysts, wrote SOPs and supported senior executives.',
      'Managed ERP quotations, annual maintenance contracts and upgrades.',
      'Worked onsite for a retail client as IT Support Engineer (2018 to 2019).',
    ],
  },
  {
    org: 'Hewlett-Packard Global Soft, Bengaluru',
    note: '',
    dates: '2012 to 2015',
    roles: ['Remote Desktop and IT Operations Specialist', 'Technical Solutions Representative II'],
    points: [
      'Delivered enterprise remote desktop support and IT operations for a global consumer goods client.',
      'Provided technical support for a security software vendor’s enterprise customers.',
    ],
  },
];

export const skills = [
  { group: 'Infrastructure', items: ['Windows Server', 'Active Directory', 'Backups', 'Windows 10/11', 'Microsoft 365'] },
  { group: 'Networking', items: ['DNS', 'DHCP', 'VPN', 'Wi-Fi', 'On-premises to cloud connectivity'] },
  { group: 'Cloud and data', items: ['AWS', 'SQL Server', 'Oracle Cloud Infrastructure', 'Data science (M.Sc.)'] },
  { group: 'ERP and service', items: ['ICG ERP (finance, purchasing, sales, materials)', 'POS integration', 'ITIL practices', 'User training', 'SOPs'] },
];

export const education = [
  { name: 'M.Sc. in Data Science', org: 'Manipal Academy of Higher Education', year: '2025' },
  { name: 'Postgraduate Certificate Programme in Cloud Computing', org: 'Manipal Academy of Higher Education', year: '2022' },
  { name: 'B.Tech in Computer Science and Engineering', org: 'SRM University', year: '2012' },
  { name: 'Diploma in Computer Engineering', org: '', year: '2007' },
];

export const certifications = [
  { name: 'Oracle Cloud Data Management 2023 Foundations Associate', status: '' },
  { name: 'Oracle Cloud Infrastructure 2021 Foundations Associate', status: '' },
  { name: 'Microsoft Certified Professional (MCP)', status: '' },
  { name: 'AWS Certified Solutions Architect – Associate', status: 'In progress' },
];

export const training = ['Google IT Support (Coursera)', 'Google Workspace (Coursera)', 'CCIE Security coursework'];

export const community = ['Organiser, AWS Community Day UAE 2024'];

export const projects = [
  {
    name: 'byteatebits.dev',
    href: 'https://github.com/byteatebitsdev/byteatebits.dev',
    text: 'This website. Static Astro site on Amazon S3 and CloudFront, with Route 53 DNS, an ACM certificate and budget alerts, all defined in AWS CDK (TypeScript) and deployed with one command.',
    tags: ['AWS CDK', 'S3', 'CloudFront', 'Route 53'],
  },
];
