/**
 * @typedef {Object} ExperienceEntry
 * @property {string} company
 * @property {string} location
 * @property {string} role
 * @property {string} date
 * @property {string[]} bullets - Plain text; wrap a phrase in **double
 *   asterisks** to render it bold (see components/ui/RichText.jsx).
 * @property {string[]} tech
 */

/** @type {ExperienceEntry[]} */
export const experience = [
  {
    company: 'Barclays',
    location: 'Whippany, NJ',
    role: 'Software Engineering Intern',
    date: 'Jun – Aug 2026',
    bullets: [
      'Modernized inventory management services from **Java 17 to Java 21** across 3+ core banking applications, improving maintainability and enterprise compatibility.',
      'Automated 5 stages of the RTSR Day 0 load workflow using **Python, Oracle SQL, and AutoSys API**, eliminating manual operational steps and reducing execution time by **6–8 hours**.',
      'Supported backend modernization with **Spring Boot** to improve data reliability for daily inventory and stock record workflows.',
    ],
    tech: ['Java 21', 'Spring Boot', 'Python', 'Oracle SQL', 'AutoSys API'],
  },
  {
    company: 'Stanford University',
    location: 'Remote',
    role: 'Section Leader · Code in Place',
    date: 'Apr – Jun 2026',
    bullets: [
      "Instructed in Stanford's global CS initiative serving **20,000+ students across 150+ countries**.",
      'Led weekly remote sections for **15 students**, covering Python fundamentals, control flow, debugging, and algorithmic thinking.',
    ],
    tech: ['Python', 'Code Review', 'CS Pedagogy'],
  },
  {
    company: 'Penske Transportation Services',
    location: 'Reading, PA',
    role: 'Software Engineering Intern',
    date: 'May – Aug 2025',
    bullets: [
      'Built a quality control app streamlining inspections for **50,000 trucks**, projected to save **6,000+ hours annually**.',
      'Engineered modular microservices using **Native Federation, Spring Boot, and SQL**; deployed to enterprise **OpenShift** environments.',
      'Integrated Retrieval-Augmented Generation via **Azure AI Foundry** for contract Q&A, projected to save **35,000+ hours annually**.',
    ],
    tech: ['Spring Boot', 'Native Federation', 'Azure AI Foundry', 'OpenShift', 'SQL'],
  },
];
