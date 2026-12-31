import type { ResumeData } from '../types';
import { TEMPLATES } from './templates';
import { PERSONAS, type Persona, cert, edu, exp, personaToResume, proj } from './templatePreviews';

/* Complete sample resumes shown on /templates. Each one opens in the builder
   through /build?sample=<id>. Every person and company here is fictional.
   prerender.mjs reads this file too, so the static HTML has the same text. */
export interface ResumeSample {
  id: string;
  title: string;
  /* Who should start from this sample. */
  text: string;
  templateId: string;
  color: string;
  guide: { href: string; label: string };
  persona: Persona;
}

const lang = (id: string, name: string, proficiency: string) => ({ id, name, proficiency });

export const RESUME_SAMPLES: ResumeSample[] = [
  {
    id: 'business-development',
    title: 'Business resume sample',
    text: 'Business development, sales and account roles.',
    templateId: 'pro-classic',
    color: '#1E3A8A',
    guide: { href: '/resume-for-business', label: 'Business resume guide' },
    persona: {
      firstName: 'Aditi', lastName: 'Rao', jobTitle: 'Business Development Manager', city: 'Bengaluru',
      summary: 'Business development manager with 6 years selling software to mid-size companies. Opened two new regions, and closes most deals by fixing one clear problem for the customer first.',
      experience: [
        exp('Northline Systems', 'Business Development Manager', 'Bengaluru', '2022', 'Present', [
          'Closed ₹3.4 crore of new business in the last financial year, 112% of target',
          'Opened the Hyderabad and Chennai markets and signed 28 first-time customers',
          'Shortened the average sales cycle from 74 to 52 days with a fixed demo plan',
        ]),
        exp('Kestrel Office Supplies', 'Business Development Executive', 'Bengaluru', '2020', '2022', [
          'Made 40 calls a day and booked 9 meetings a week on average',
          'Renewed 85% of assigned accounts and raised the average order by 18%',
        ]),
      ],
      education: [edu('Lakeside School of Management', 'MBA', 'Marketing', 'Bengaluru', '2018', '2020')],
      skills: ['Lead Generation', 'Negotiation', 'Account Management', 'CRM Reporting', 'Proposal Writing', 'Sales Forecasting', 'MS Excel'],
      projects: [], certifications: [], languages: [],
    },
  },
  {
    id: 'business-manager',
    title: 'Business manager resume sample',
    text: 'Operations, branch and store managers.',
    templateId: 'corp-standard',
    color: '#0F766E',
    guide: { href: '/resume-format-for-experienced', label: 'Experienced format guide' },
    persona: {
      firstName: 'Imran', lastName: 'Shaikh', jobTitle: 'Business Operations Manager', city: 'Pune',
      summary: 'Operations manager with 9 years running retail and warehouse teams. Owns budget, staffing and stock for 4 locations, and reports results every week in plain numbers.',
      experience: [
        exp('Homecart Retail', 'Operations Manager', 'Pune', '2021', 'Present', [
          'Run 4 stores and 62 staff with a yearly budget of ₹5.6 crore',
          'Cut stock losses from 2.8% to 1.3% with weekly cycle counts',
          'Rebuilt the shift plan and reduced overtime cost by 21%',
        ]),
        exp('Metro Fresh Foods', 'Assistant Store Manager', 'Mumbai', '2017', '2021', [
          'Trained 35 new employees and halved first-month exits',
          'Raised average bill value by 14% through better shelf placement',
        ]),
      ],
      education: [edu('Savitribai Phule Pune University', 'BBA', 'Business Administration', 'Pune', '2014', '2017')],
      skills: ['Operations Management', 'Budgeting', 'Inventory Control', 'Team Leadership', 'Vendor Management', 'Data Reporting'],
      projects: [], certifications: [cert('Lean Six Sigma Green Belt', 'Training institute', '2023')], languages: [],
    },
  },
  {
    id: 'business-graduate',
    title: 'Business graduate resume sample',
    text: 'BBA, B.Com and MBA students applying for a first role.',
    templateId: 'modern-minimal',
    color: '#5B3DF5',
    guide: { href: '/resume-for-mba-freshers', label: 'MBA fresher guide' },
    persona: {
      firstName: 'Ishita', lastName: 'Bose', jobTitle: 'BBA Graduate, Business Analyst Trainee', city: 'Kolkata',
      summary: 'BBA graduate with one internship in sales reporting and two survey projects. Strong in Excel, and comfortable explaining numbers to people who do not like numbers.',
      experience: [
        exp('Eastbay Distributors', 'Business Intern', 'Kolkata', 'Jan 2026', 'Apr 2026', [
          'Built a weekly Excel sales report used by 6 area managers',
          'Cleaned 4,200 customer records and removed 380 duplicates',
        ]),
      ],
      education: [edu('Eastern Institute of Commerce', 'BBA', 'Finance and Analytics', 'Kolkata', '2023', '2026', 'CGPA 8.2 / 10')],
      skills: ['MS Excel', 'Power BI Basics', 'Market Research', 'Presentation', 'Business Communication', 'SQL Basics'],
      projects: [
        proj('Local cafe pricing study', 'Survey and Excel', 'Surveyed 120 customers and suggested 3 price changes that the owner tested.'),
        proj('Break-even model for a food stall', 'Excel', 'Compared rent, staff and food cost for 2 locations.'),
      ],
      certifications: [], languages: [],
    },
  },
  {
    id: 'part-time',
    title: 'Part-time job resume sample',
    text: 'Students and anyone looking for shop, cafe or evening work.',
    templateId: 'minimal-black',
    color: '#171D2F',
    guide: { href: '/resume-format-for-freshers', label: 'Fresher format guide' },
    persona: {
      firstName: 'Tara', lastName: 'Dsouza', jobTitle: 'Part-time Store Assistant', city: 'Goa',
      summary: 'Second-year college student available on weekday evenings and full weekends. One year of cafe and shop work, comfortable with billing, busy hours and customers in three languages.',
      experience: [
        exp('Harbour Cafe', 'Part-time Cafe Assistant', 'Panaji', 'Jun 2025', 'Present', [
          'Serve 60 to 80 customers in a 5-hour evening shift',
          'Handle cash and UPI billing, and close the counter with no shortage',
        ]),
      ],
      education: [edu('Government College of Arts', 'B.A.', 'Economics (second year)', 'Panaji', '2024', '2027')],
      skills: ['Billing and Cash Handling', 'Customer Service', 'Stock Refilling', 'Teamwork', 'Punctuality'],
      projects: [], certifications: [],
      languages: [lang('l1', 'English', 'Fluent'), lang('l2', 'Hindi', 'Fluent'), lang('l3', 'Konkani', 'Native')],
    },
  },
  {
    id: 'first-job',
    title: '10th or 12th pass resume sample',
    text: 'A first job with no office experience: helper, delivery, store or data entry.',
    templateId: 'ats-friendly',
    color: '#171D2F',
    guide: { href: '/10th-pass-resume-kaise-banaye', label: '10th pass resume guide' },
    persona: {
      firstName: 'Suresh', lastName: 'Patil', jobTitle: 'Store Helper', city: 'Nashik',
      summary: '10th pass candidate looking for a store helper or packing job. One year of helping in a family grocery shop, on time every day and ready for shift work.',
      experience: [
        exp('Patil Kirana Store (family shop)', 'Shop Helper', 'Nashik', '2025', 'Present', [
          'Unload and arrange 30 to 40 cartons of stock each week',
          'Prepare bills and take cash and UPI payments in the evening',
          'Deliver 10 to 12 home orders a day by bicycle',
        ]),
      ],
      education: [edu('New English School', '10th (SSC)', 'Maharashtra State Board', 'Nashik', '2023', '2025', '64%')],
      skills: ['Stock Arrangement', 'Packing', 'Basic Billing', 'Google Maps', 'Two-wheeler Riding', 'Punctuality'],
      projects: [], certifications: [],
      languages: [lang('l1', 'Marathi', 'Native'), lang('l2', 'Hindi', 'Fluent')],
    },
  },
  {
    id: 'btech-fresher',
    title: 'Fresher resume sample',
    text: 'Engineering and IT graduates with projects and an internship.',
    templateId: 'modern-crisp',
    color: '#1D4ED8',
    guide: { href: '/resume-for-btech-freshers', label: 'B.Tech fresher guide' },
    persona: PERSONAS.fresher,
  },
  {
    id: 'accountant',
    title: 'Accountant resume sample',
    text: 'Accounts, GST, audit and finance roles.',
    templateId: 'pro-finance',
    color: '#171D2F',
    guide: { href: '/resume-for-accountant', label: 'Accountant resume guide' },
    persona: PERSONAS.finance,
  },
  {
    id: 'customer-support',
    title: 'Customer support resume sample',
    text: 'BPO, call centre and help-desk roles.',
    templateId: 'pro-blue',
    color: '#0F766E',
    guide: { href: '/resume-for-customer-support', label: 'Customer support guide' },
    persona: {
      firstName: 'Pooja', lastName: 'Menon', jobTitle: 'Customer Support Executive', city: 'Noida',
      summary: 'Customer support executive with 3 years in voice and chat for a telecom brand. Calm with upset callers, types 42 words a minute and works rotating shifts.',
      experience: [
        exp('Clearvoice Services', 'Customer Support Executive', 'Noida', '2023', 'Present', [
          'Handle 70 calls and 25 chats a day with a 92% satisfaction score',
          'Solve 81% of issues on the first call, against a team average of 74%',
          'Coach 4 new joiners in their first two weeks on the floor',
        ]),
      ],
      education: [edu('Delhi University', 'B.A.', 'English', 'Delhi', '2020', '2023')],
      skills: ['Voice and Chat Support', 'CRM Tools', 'Complaint Handling', 'Typing 42 wpm', 'Hindi and English', 'Shift Work'],
      projects: [], certifications: [], languages: [],
    },
  },
];

export const findSample = (id: string | null) => RESUME_SAMPLES.find(s => s.id === id);

export const sampleLayout = (s: ResumeSample) =>
  TEMPLATES.find(t => t.id === s.templateId)?.layout ?? 'classic';

/* Contact details stay obvious placeholders, because people send what they export. */
export const sampleToResume = (s: ResumeSample): ResumeData => {
  const data = personaToResume(s.persona, s.templateId, s.color);
  return { ...data, personalInfo: { ...data.personalInfo, phone: '98XXX XXXXX', linkedin: '' } };
};
