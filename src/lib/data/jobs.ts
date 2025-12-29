import type { Job, JobLocation, JobRole } from '@/lib/types';

export const jobRoles: JobRole[] = ["Data Analyst", "Backend Developer", "Machine Learning Engineer", "NLP Engineer"];
export const jobLocations: JobLocation[] = ["Bangalore", "Chennai", "Remote"];

export const jobs: Job[] = [
  // Data Analyst
  {
    id: 'da-bng-1',
    title: 'Data Analyst',
    company: 'Innovate Corp',
    logo: 'IC',
    location: 'Bangalore',
    description: 'Analyze large datasets to extract meaningful insights and support data-driven decision-making.',
    applyLink: '#',
    role: 'Data Analyst',
  },
  {
    id: 'da-chn-1',
    title: 'Junior Data Analyst',
    company: 'Solutions Inc.',
    logo: 'SI',
    location: 'Chennai',
    description: 'Work with senior analysts to process data and generate reports for business stakeholders.',
    applyLink: '#',
    role: 'Data Analyst',
  },
  {
    id: 'da-rem-1',
    title: 'Remote Data Analyst',
    company: 'Global Analytics',
    logo: 'GA',
    location: 'Remote',
    description: 'Join a distributed team to provide analytical support across various international projects.',
    applyLink: '#',
    role: 'Data Analyst',
  },
  
  // Backend Developer
  {
    id: 'be-bng-1',
    title: 'Backend Developer',
    company: 'TechSys',
    logo: 'TS',
    location: 'Bangalore',
    description: 'Develop and maintain server-side logic, APIs, and integrations for our web applications.',
    applyLink: '#',
    role: 'Backend Developer',
  },
    {
    id: 'be-chn-1',
    title: 'Associate Software Engineer',
    company: 'CodeWeavers',
    logo: 'CW',
    location: 'Chennai',
    description: 'Build robust and scalable backend services using modern technologies and best practices.',
    applyLink: '#',
    role: 'Backend Developer',
  },
  {
    id: 'be-rem-1',
    title: 'Remote Backend Engineer',
    company: 'Connect Platform',
    logo: 'CP',
    location: 'Remote',
    description: 'Design, build, and scale the infrastructure that powers our global user base.',
    applyLink: '#',
    role: 'Backend Developer',
  },

  // Machine Learning Engineer
  {
    id: 'ml-bng-1',
    title: 'Machine Learning Engineer',
    company: 'AI Forward',
    logo: 'AF',
    location: 'Bangalore',
    description: 'Design and implement machine learning models to solve complex business problems.',
    applyLink: '#',
    role: 'Machine Learning Engineer',
  },
  {
    id: 'ml-chn-1',
    title: 'ML Engineer Intern',
    company: 'DataMinds',
    logo: 'DM',
    location: 'Chennai',
    description: 'Join our research team to experiment with and deploy cutting-edge ML algorithms.',
    applyLink: '#',
    role: 'Machine Learning Engineer',
  },
  {
    id: 'ml-rem-1',
    title: 'Remote AI/ML Engineer',
    company: 'Future AI',
    logo: 'FA',
    location: 'Remote',
    description: 'Develop and deploy machine learning solutions in a fully remote, agile environment.',
    applyLink: '#',
    role: 'Machine Learning Engineer',
  },

  // NLP Engineer
  {
    id: 'nlp-bng-1',
    title: 'NLP Engineer',
    company: 'LingoTech',
    logo: 'LT',
    location: 'Bangalore',
    description: 'Build and optimize NLP models for text understanding, classification, and generation.',
    applyLink: '#',
    role: 'NLP Engineer',
  },
  {
    id: 'nlp-chn-1',
    title: 'Junior NLP Scientist',
    company: 'Textual AI',
    logo: 'TA',
    location: 'Chennai',
    description: 'Contribute to our NLP projects, focusing on language model training and evaluation.',
    applyLink: '#',
    role: 'NLP Engineer',
  },
  {
    id: 'nlp-rem-1',
    title: 'Remote NLP Specialist',
    company: 'WordWise',
    logo: 'WW',
    location: 'Remote',
    description: 'Work on developing advanced conversational AI and text analytics solutions.',
    applyLink: '#',
    role: 'NLP Engineer',
  },
];
