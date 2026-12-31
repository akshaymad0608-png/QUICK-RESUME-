import type { ResumeData } from '../types';
import type { TemplateData } from './templates';

/* Sample content shown inside the template cards on /templates.
   Every persona is fictional. Cards pick the persona that matches the template's
   category so a nurse template looks like a nurse resume, a fresher template
   leads with education and projects, and so on — instead of every card showing
   the same US marketing manager. */

export type Persona = Pick<ResumeData, 'summary' | 'experience' | 'education' | 'skills' | 'projects' | 'certifications' | 'languages'> & {
  firstName: string;
  lastName: string;
  jobTitle: string;
  city: string;
};

let n = 0;
const id = () => String(++n);

export const exp = (company: string, jobTitle: string, city: string, startDate: string, endDate: string, bullets: string[]) => ({
  id: id(), company, jobTitle, city, country: 'India', startDate, endDate,
  isPresent: endDate === 'Present', description: bullets.map(b => `• ${b}`).join('\n'),
});

export const edu = (schoolName: string, degree: string, fieldOfStudy: string, city: string, startYear: string, endYear: string, description = '') => ({
  id: id(), schoolName, degree, fieldOfStudy, city, country: 'India', startYear, endYear, description,
});

export const proj = (title: string, subtitle: string, description: string) => ({
  id: id(), title, subtitle, link: '', startDate: '', endDate: '', description,
});

export const cert = (name: string, issuer: string, date: string) => ({ id: id(), name, issuer, date, link: '' });

export const PERSONAS: Record<string, Persona> = {
  general: {
    firstName: 'Priya', lastName: 'Sharma', jobTitle: 'Senior Marketing Manager', city: 'Bengaluru',
    summary: 'Marketing manager with 8 years in B2B SaaS. Led growth campaigns across paid, content and email, and built a team of 12. Known for turning scattered channels into one measurable funnel.',
    experience: [
      exp('Zenith Software', 'Senior Marketing Manager', 'Bengaluru', '2020', 'Present', [
        'Rebuilt the lead funnel, lifting qualified leads by 40% in two quarters',
        'Managed a team of 12 and a yearly budget of ₹1.8 crore',
        'Launched 6 product campaigns that brought in ₹4.2 crore of pipeline',
      ]),
      exp('BrightPath Media', 'Marketing Executive', 'Pune', '2016', '2020', [
        'Grew organic traffic from 20k to 95k monthly visits through a content calendar',
        'Cut cost per lead by 25% by moving spend to the best-performing channels',
      ]),
    ],
    education: [edu('Savitribai Phule Pune University', 'MBA', 'Marketing', 'Pune', '2014', '2016')],
    skills: ['Digital Marketing', 'SEO and SEM', 'Content Strategy', 'Team Leadership', 'Google Analytics', 'HubSpot', 'Budget Planning'],
    projects: [], certifications: [], languages: [],
  },
  fresher: {
    firstName: 'Rahul', lastName: 'Verma', jobTitle: 'B.Tech Computer Science Fresher', city: 'Indore',
    summary: 'Final-year B.Tech student with two internships and three built projects. Comfortable with Java, SQL and React, and looking for a first role where I can ship real features.',
    experience: [
      exp('NexaTech Solutions', 'Software Intern', 'Indore', 'Jan 2026', 'Jun 2026', [
        'Built 4 REST endpoints in Spring Boot used by the internal admin dashboard',
        'Wrote unit tests that raised coverage of the module from 48% to 82%',
      ]),
    ],
    education: [edu('Institute of Engineering and Technology', 'B.Tech', 'Computer Science', 'Indore', '2022', '2026', 'CGPA 8.4 / 10. Member of the coding club.')],
    skills: ['Java', 'SQL', 'React', 'Spring Boot', 'Git', 'Data Structures', 'Problem Solving'],
    projects: [
      proj('Campus Placement Tracker', 'React, Node.js, MongoDB', 'Web app used by 300 students to track applications and interview rounds.'),
      proj('Expense Splitter', 'Java, MySQL', 'Console app that splits group expenses and exports a summary.'),
    ],
    certifications: [cert('Java Programming', 'NPTEL', '2025')],
    languages: [],
  },
  student: {
    firstName: 'Ananya', lastName: 'Iyer', jobTitle: 'Final-year B.Com Student', city: 'Chennai',
    summary: 'Commerce student with a strong grounding in accounting and Excel, seeking a summer internship in finance. Treasurer of the college commerce society.',
    experience: [
      exp('Mehta and Associates', 'Accounts Intern', 'Chennai', 'May 2026', 'Jul 2026', [
        'Entered and reconciled 300+ purchase invoices in Tally each week',
        'Prepared GST working sheets for 12 clients under supervision',
      ]),
    ],
    education: [edu('Loyola College', 'B.Com', 'Accounting and Finance', 'Chennai', '2023', '2026', 'CGPA 8.9 / 10. Dean’s list, two semesters.')],
    skills: ['Tally Prime', 'MS Excel', 'GST Basics', 'Financial Accounting', 'Communication', 'Teamwork'],
    projects: [proj('Budget model for the college fest', 'Excel', 'Tracked sponsorship income and spend for a ₹6 lakh event.')],
    certifications: [], languages: [],
  },
  developer: {
    firstName: 'Karan', lastName: 'Mehta', jobTitle: 'Full-Stack Software Engineer', city: 'Hyderabad',
    summary: 'Software engineer with 5 years building web products in React and Node.js. Cut page load times and owned the checkout service used by 200k customers.',
    experience: [
      exp('Cartwise Technologies', 'Software Engineer II', 'Hyderabad', '2022', 'Present', [
        'Rebuilt the checkout service, reducing failed payments by 31%',
        'Cut average page load from 4.1s to 1.9s with code splitting and caching',
        'Mentored 3 junior developers and ran the weekly code review',
      ]),
      exp('Pixelhive Labs', 'Software Engineer', 'Pune', '2020', '2022', [
        'Built a React dashboard used by 40 support agents daily',
        'Added automated tests that caught 60+ regressions before release',
      ]),
    ],
    education: [edu('Vellore Institute of Technology', 'B.Tech', 'Computer Science', 'Vellore', '2016', '2020')],
    skills: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'PostgreSQL', 'AWS', 'Docker', 'System Design'],
    projects: [proj('Open-source form builder', 'TypeScript, React', '1.2k GitHub stars, used by 30+ teams.')],
    certifications: [cert('AWS Certified Developer – Associate', 'Amazon Web Services', '2024')],
    languages: [],
  },
  designer: {
    firstName: 'Meera', lastName: 'Kapoor', jobTitle: 'Senior UI/UX Designer', city: 'Mumbai',
    summary: 'Product designer with 6 years across fintech and e-commerce. Turns research into simple flows and has shipped redesigns that lifted sign-up conversion by 22%.',
    experience: [
      exp('Finora Pay', 'Senior Product Designer', 'Mumbai', '2021', 'Present', [
        'Redesigned onboarding, raising completed sign-ups from 54% to 66%',
        'Built a design system of 80 components adopted by 5 squads',
        'Ran 24 user interviews that shaped the 2026 roadmap',
      ]),
      exp('Studio Kite', 'UI Designer', 'Mumbai', '2018', '2021', [
        'Delivered brand and web designs for 15 startup clients',
      ]),
    ],
    education: [edu('National Institute of Design', 'B.Des', 'Communication Design', 'Ahmedabad', '2014', '2018')],
    skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems', 'Wireframing', 'Accessibility'],
    projects: [], certifications: [], languages: [],
  },
  marketing: {
    firstName: 'Sana', lastName: 'Khan', jobTitle: 'Digital Marketing Specialist', city: 'Delhi',
    summary: 'Performance marketer with 4 years running paid and organic campaigns for D2C brands. Strong with analytics, and always reports on cost per sale, not clicks.',
    experience: [
      exp('Urbanloom Retail', 'Digital Marketing Specialist', 'Delhi', '2023', 'Present', [
        'Managed ₹35 lakh of monthly ad spend with a blended ROAS of 4.3',
        'Launched an email flow that now brings 18% of total revenue',
        'Grew Instagram from 12k to 61k followers in 14 months',
      ]),
      exp('Growth Garage', 'Marketing Associate', 'Gurugram', '2021', '2023', [
        'Wrote and published 70 SEO articles that ranked on page one',
      ]),
    ],
    education: [edu('Delhi University', 'B.A.', 'Mass Communication', 'Delhi', '2018', '2021')],
    skills: ['Meta Ads', 'Google Ads', 'SEO', 'Email Marketing', 'Google Analytics 4', 'Copywriting'],
    projects: [], certifications: [cert('Google Ads Search Certification', 'Google', '2025')], languages: [],
  },
  healthcare: {
    firstName: 'Sneha', lastName: 'Nair', jobTitle: 'Registered Staff Nurse (ICU)', city: 'Kochi',
    summary: 'B.Sc Nursing graduate with 5 years in a 400-bed multispecialty hospital, 3 of them in the ICU. Registered with the Kerala Nurses and Midwives Council, BLS and ACLS certified.',
    experience: [
      exp('Lakeshore Hospital', 'Staff Nurse, ICU', 'Kochi', '2023', 'Present', [
        'Cared for 6 ventilated and post-operative patients per shift',
        'Trained 10 new nurses on ICU monitoring and infection-control protocol',
        'Recorded zero medication errors across 18 months of audits',
      ]),
      exp('St. Mary’s Hospital', 'Staff Nurse, Ward', 'Kochi', '2021', '2023', [
        'Handled 20-bed medical ward rounds, dressings and discharge planning',
      ]),
    ],
    education: [edu('Government College of Nursing', 'B.Sc', 'Nursing', 'Kochi', '2017', '2021')],
    skills: ['Patient Monitoring', 'IV Cannulation', 'Ventilator Care', 'Infection Control', 'Electronic Health Records', 'Emergency Response'],
    projects: [], certifications: [cert('BLS and ACLS', 'American Heart Association', '2025')], languages: [],
  },
  finance: {
    firstName: 'Vikram', lastName: 'Joshi', jobTitle: 'Senior Accountant', city: 'Ahmedabad',
    summary: 'Accountant with 7 years in audit, GST and month-end close. CA Inter, expert in Tally and Excel, and known for clean reconciliations that finish a day early.',
    experience: [
      exp('Shah and Patel Associates', 'Senior Accountant', 'Ahmedabad', '2021', 'Present', [
        'Closed books for 25 clients each month, 2 days faster than before',
        'Filed GST returns with zero late fees across 3 financial years',
        'Reconciled bank and vendor ledgers worth ₹9 crore a year',
      ]),
      exp('Dalal Traders', 'Accounts Executive', 'Ahmedabad', '2019', '2021', [
        'Managed payables, receivables and TDS filing for a ₹12 crore business',
      ]),
    ],
    education: [edu('Gujarat University', 'B.Com', 'Accounting', 'Ahmedabad', '2015', '2018')],
    skills: ['Tally Prime', 'GST and TDS', 'MS Excel', 'Bank Reconciliation', 'Audit Support', 'Financial Reporting'],
    projects: [], certifications: [cert('CA Intermediate', 'ICAI', '2020')], languages: [],
  },
  teacher: {
    firstName: 'Neha', lastName: 'Gupta', jobTitle: 'Primary School Teacher', city: 'Jaipur',
    summary: 'B.Ed qualified teacher with 6 years teaching English and EVS to classes 3 to 5. Builds activity-based lessons and keeps parents closely involved.',
    experience: [
      exp('Greenfield Public School', 'Primary Teacher', 'Jaipur', '2020', 'Present', [
        'Teach 38 students per class and raised average English scores by 14%',
        'Designed a reading club that 70% of the class joined',
        'Held parent meetings each term with 95% attendance',
      ]),
    ],
    education: [
      edu('University of Rajasthan', 'B.Ed', 'Elementary Education', 'Jaipur', '2017', '2019'),
      edu('University of Rajasthan', 'B.A.', 'English', 'Jaipur', '2014', '2017'),
    ],
    skills: ['Lesson Planning', 'Classroom Management', 'Activity-Based Learning', 'Parent Communication', 'CTET Qualified', 'Smart Board'],
    projects: [], certifications: [cert('CTET Paper 1 and 2', 'CBSE', '2019')], languages: [],
  },
  engineering: {
    firstName: 'Arjun', lastName: 'Reddy', jobTitle: 'Mechanical Design Engineer', city: 'Pune',
    summary: 'Mechanical engineer with 4 years in automotive component design. Skilled in CATIA and GD&T, and recently cut tooling cost on a bracket line by 12%.',
    experience: [
      exp('Torque Dynamics', 'Design Engineer', 'Pune', '2022', 'Present', [
        'Designed 14 sheet-metal parts in CATIA V5 for a new SUV platform',
        'Re-engineered a bracket and saved ₹7 lakh a year in tooling',
        'Ran FEA checks that removed 2 design iterations per part',
      ]),
    ],
    education: [edu('College of Engineering Pune', 'B.Tech', 'Mechanical Engineering', 'Pune', '2018', '2022', 'CGPA 8.1 / 10')],
    skills: ['CATIA V5', 'SolidWorks', 'GD&T', 'ANSYS', 'DFMEA', 'Sheet Metal Design'],
    projects: [proj('Formula Student chassis', 'Team project', 'Designed the front suspension mounts for a 6-member team.')],
    certifications: [], languages: [],
  },
  executive: {
    firstName: 'Rohan', lastName: 'Malhotra', jobTitle: 'Vice President, Operations', city: 'Mumbai',
    summary: 'Operations leader with 18 years scaling logistics businesses. Led a 1,400-person network, cut delivery cost per order by 19% and opened 11 new hubs without missing a service target.',
    experience: [
      exp('Swiftline Logistics', 'Vice President, Operations', 'Mumbai', '2019', 'Present', [
        'Run a ₹620 crore operation across 38 hubs and 1,400 people',
        'Cut delivery cost per order by 19% through route and hub redesign',
        'Opened 11 hubs in 24 months with on-time delivery above 96%',
      ]),
      exp('Fleetgrid India', 'General Manager, Operations', 'Mumbai', '2013', '2019', [
        'Grew the fleet from 180 to 640 vehicles and halved vehicle idle time',
      ]),
    ],
    education: [edu('IIM Lucknow', 'MBA', 'Operations', 'Lucknow', '2005', '2007')],
    skills: ['P&L Ownership', 'Supply Chain Strategy', 'Network Design', 'Vendor Negotiation', 'Team Building', 'Lean Six Sigma'],
    projects: [], certifications: [], languages: [],
  },
};

const PERSONA_BY_CATEGORY: Record<string, keyof typeof PERSONAS> = {
  Fresher: 'fresher',
  Student: 'student',
  Developer: 'developer',
  Designer: 'designer',
  Creative: 'designer',
  Marketing: 'marketing',
  Healthcare: 'healthcare',
  Finance: 'finance',
  Teacher: 'teacher',
  Engineering: 'engineering',
  Executive: 'executive',
};

/* Layouts that are built around a profile picture. Everything else previews
   without one, which matches the advice on our photo guide for Indian
   private-sector jobs and keeps ATS-focused cards honest. */
const PHOTO_LAYOUTS = new Set(['creative', 'sidebar', 'timeline', 'two-column']);

/* Plain inline avatar so the preview makes no third-party request. */
const AVATAR =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="#E4DEFF"/><circle cx="60" cy="46" r="22" fill="#8B6CFF"/><path d="M16 120c0-26 20-42 44-42s44 16 44 42z" fill="#5B3DF5"/></svg>'
  );

export const previewShowsPhoto = (t: Pick<TemplateData, 'layout' | 'id'>) =>
  PHOTO_LAYOUTS.has(t.layout) || t.id === 'layout-photo';

export function buildPreviewData(template: TemplateData, color: string): ResumeData {
  const p = PERSONAS[PERSONA_BY_CATEGORY[template.category] ?? 'general'];
  return personaToResume(p, template.id, color, previewShowsPhoto(template) ? AVATAR : '');
}

/* Turns a sample persona into full builder data in the given template. */
export function personaToResume(p: Persona, templateId: string, color: string, photoUrl = ''): ResumeData {
  const slug = `${p.firstName}.${p.lastName}`.toLowerCase();
  return {
    personalInfo: {
      firstName: p.firstName,
      lastName: p.lastName,
      jobTitle: p.jobTitle,
      email: `${slug}@example.com`,
      phone: '98765 43210',
      phoneCode: '+91',
      location: `${p.city}, India`,
      city: p.city,
      country: 'India',
      linkedin: `linkedin.com/in/${slug.replace('.', '-')}`,
      portfolio: '',
      website: '',
      address: '',
      photoUrl,
    },
    summary: p.summary,
    experience: p.experience,
    education: p.education,
    skills: p.skills,
    projects: p.projects,
    certifications: p.certifications,
    languages: p.languages,
    design: {
      template: templateId,
      color,
      headingFont: 'Inter, sans-serif',
      bodyFont: 'Inter, sans-serif',
      fontSize: '13px',
      lineHeight: '1.6',
      spacing: 'normal',
      pageStyle: 'classic',
    },
  };
}
